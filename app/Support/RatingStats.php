<?php

namespace App\Support;

use App\Models\Conversation;
use App\Models\Site;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;

/**
 * Visitor satisfaction figures for the dashboard. Like the other dashboard figures,
 * a rating belongs to the day its conversation started.
 */
class RatingStats
{
    private const MAX_VISITORS = 100;

    /**
     * @param  Collection<int, string>  $siteIds
     */
    public static function for(Collection $siteIds, int $days): array
    {
        $now = Carbon::now();
        $since = $now->copy()->subDays($days);
        $inPeriod = fn (): Builder => Conversation::whereIn('site_id', $siteIds)->where('created_at', '>=', $since);

        // One small query (at most 5 rows a day) feeds the totals, the distribution and the trend
        $rows = $inPeriod()
            ->whereNotNull('rating')
            ->selectRaw('DATE(created_at) as date, rating, COUNT(*) as count')
            ->groupByRaw('DATE(created_at), rating')
            ->toBase()
            ->get();

        $count = (int) $rows->sum('count');

        // A rated conversation that was reopened still counts as ended
        $ended = $inPeriod()
            ->where(fn (Builder $query) => $query->where('status', '!=', 'active')->orWhereNotNull('rating'))
            ->count();

        $previousAverage = Conversation::whereIn('site_id', $siteIds)
            ->where('created_at', '>=', $since->copy()->subDays($days))
            ->where('created_at', '<', $since)
            ->avg('rating');

        return [
            'count' => $count,
            'average' => self::average($rows),
            'previous_average' => $previousAverage === null ? null : round((float) $previousAverage, 2),
            'satisfied_percent' => self::percent((int) $rows->where('rating', '>=', 4)->sum('count'), $count),
            'ended_conversations' => $ended,
            'response_rate_percent' => self::percent($count, $ended),
            'distribution' => collect([5, 4, 3, 2, 1])->map(function (int $rating) use ($rows, $count) {
                $given = (int) $rows->where('rating', $rating)->sum('count');

                return ['rating' => $rating, 'count' => $given, 'percent' => self::percent($given, $count)];
            })->all(),
            'trend' => self::trend($rows, $since, $now, $days > 30 ? 7 : 1),
            'visitors' => self::visitors($inPeriod()),
        ];
    }

    /**
     * Average per day or per week, with empty steps included so the time axis stays even.
     */
    private static function trend(Collection $rows, Carbon $since, Carbon $now, int $step): array
    {
        $trend = [];

        for ($from = $since->copy()->startOfDay(); $from <= $now; $from->addDays($step)) {
            $first = $from->toDateString();
            $last = $from->copy()->addDays($step - 1)->min($now)->toDateString();
            $given = $rows->whereBetween('date', [$first, $last]);

            $trend[] = [
                'from' => $first,
                'to' => $last,
                'count' => (int) $given->sum('count'),
                'average' => self::average($given),
            ];
        }

        return $trend;
    }

    /**
     * Ratings per visitor, latest first. Visitors have no account, so the name they typed
     * is all there is to group on: the same name on one site counts as one visitor.
     */
    private static function visitors(Builder $query): array
    {
        $visitors = $query
            ->whereNotNull('rating')
            ->selectRaw("site_id, MIN(NULLIF(TRIM(visitor_name), '')) as name, COUNT(*) as count, AVG(rating) as average, MIN(rating) as lowest, MAX(created_at) as last_chat_at")
            ->groupByRaw("site_id, LOWER(NULLIF(TRIM(visitor_name), ''))")
            ->orderByDesc('last_chat_at')
            ->limit(self::MAX_VISITORS)
            ->toBase()
            ->get();

        $siteNames = Site::whereIn('id', $visitors->pluck('site_id')->unique())->pluck('name', 'id');

        return $visitors->map(fn (object $visitor) => [
            'name' => $visitor->name,
            'site' => $siteNames[$visitor->site_id] ?? null,
            'count' => (int) $visitor->count,
            'average' => round((float) $visitor->average, 2),
            'lowest' => (int) $visitor->lowest,
            'last_chat_at' => Carbon::parse($visitor->last_chat_at)->toIso8601String(),
        ])->all();
    }

    private static function average(Collection $rows): ?float
    {
        $count = $rows->sum('count');

        return $count > 0 ? round($rows->sum(fn (object $row) => $row->rating * $row->count) / $count, 2) : null;
    }

    private static function percent(int $part, int $whole): int
    {
        return $whole > 0 ? (int) round($part / $whole * 100) : 0;
    }
}
