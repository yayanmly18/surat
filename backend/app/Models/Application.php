<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Application extends Model
{
    use HasFactory;

    protected $fillable = [
        'reference', 'user_id', 'type', 'status', 'target', 'purpose',
        'rejection_reason', 'reviewed_by', 'reviewed_at',
        'template_id', 'input_data',
        'resubmission_allowed', 'resubmission_used_at',
    ];

    protected function casts(): array
    {
        return ['reviewed_at' => 'datetime', 'resubmission_used_at' => 'datetime', 'resubmission_allowed' => 'boolean', 'input_data' => 'array'];
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function reviewer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reviewed_by');
    }

    public function template(): BelongsTo
    {
        return $this->belongsTo(LetterTemplate::class, 'template_id');
    }

    public function events(): HasMany
    {
        return $this->hasMany(ApplicationEvent::class);
    }

    public function getRouteKeyName(): string
    {
        return 'reference';
    }
}
