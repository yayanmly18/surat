<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class LetterTemplate extends Model
{
    protected $fillable = ['name', 'description', 'type', 'file_path', 'original_name', 'uploaded_by', 'active', 'fields'];

    protected function casts(): array
    {
        return ['fields' => 'array', 'active' => 'boolean'];
    }

    public function uploader(): BelongsTo
    {
        return $this->belongsTo(User::class, 'uploaded_by');
    }

    public function applications(): HasMany
    {
        return $this->hasMany(Application::class, 'template_id');
    }
}
