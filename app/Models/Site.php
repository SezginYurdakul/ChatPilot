<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Site extends Model
{
    use HasFactory, HasUuids;

    protected $fillable = [
        'name',
        'domain',
        'api_key',
        'ai_provider',
        'ai_api_key',
        'ai_system_prompt',
        'settings',
        'is_active',
    ];

    protected $hidden = [
        'ai_api_key',
    ];

    protected function casts(): array
    {
        return [
            'settings' => 'array',
            'ai_api_key' => 'encrypted',
            'is_active' => 'boolean',
        ];
    }

    /**
     * Check a browser Origin against the site's domain. Subdomains are included,
     * and the domain field can hold several domains separated by commas.
     */
    public function allowsOrigin(string $origin): bool
    {
        $host = strtolower((string) parse_url($origin, PHP_URL_HOST));

        // The widget can also run on ChatPilot's own host
        $domains = [...explode(',', $this->domain), (string) config('app.url')];

        foreach ($domains as $domain) {
            $domain = strtolower(trim($domain));
            $domain = parse_url(str_contains($domain, '://') ? $domain : "https://{$domain}", PHP_URL_HOST);

            if ($host !== '' && $domain && ($host === $domain || str_ends_with($host, ".{$domain}"))) {
                return true;
            }
        }

        return false;
    }

    public function admins(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'site_user')
            ->withTimestamps();
    }

    public function conversations(): HasMany
    {
        return $this->hasMany(Conversation::class);
    }

    public function aiLogs(): HasMany
    {
        return $this->hasMany(AiLog::class);
    }
}
