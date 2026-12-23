<?php

namespace App\Support;

use Illuminate\Support\Facades\Cache;

/**
 * Tracks which admins are online per site.
 * A site counts as online while at least one of its admins is.
 */
class AdminPresence
{
    private const TTL_SECONDS = 30;

    private static function key(string $siteId): string
    {
        return "chatpilot:admins_online:{$siteId}";
    }

    public static function heartbeat(string $siteId, string $userId): void
    {
        self::update($siteId, fn (array $admins) => [
            ...$admins,
            $userId => now()->addSeconds(self::TTL_SECONDS)->getTimestamp(),
        ]);
    }

    public static function markOffline(string $siteId, string $userId): void
    {
        self::update($siteId, function (array $admins) use ($userId) {
            unset($admins[$userId]);

            return $admins;
        });
    }

    public static function isOnline(string $siteId): bool
    {
        return self::onlineAdmins($siteId) !== [];
    }

    /**
     * @return array<string, int> Admin id => expiry timestamp
     */
    private static function onlineAdmins(string $siteId): array
    {
        return array_filter(
            Cache::get(self::key($siteId), []),
            fn (int $expiresAt) => $expiresAt > now()->getTimestamp(),
        );
    }

    /**
     * Admins share one cache entry, so lock it while changing it.
     */
    private static function update(string $siteId, callable $change): void
    {
        $key = self::key($siteId);

        Cache::lock("{$key}:lock", 5)->block(3, fn () => Cache::put(
            $key,
            $change(self::onlineAdmins($siteId)),
            self::TTL_SECONDS,
        ));
    }
}
