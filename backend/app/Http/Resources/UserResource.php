<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'npm' => $this->npm,
            'study_program' => $this->study_program,
            'phone' => $this->phone,
            'avatar_url' => $this->avatar_path ? \Illuminate\Support\Facades\Storage::disk('public')->url($this->avatar_path) : null,
            'cover_url' => $this->cover_path ? \Illuminate\Support\Facades\Storage::disk('public')->url($this->cover_path) : null,
            'role' => $this->role,
            'applications_count' => $this->whenCounted('applications'),
            'applications_max_created_at' => $this->whenAggregated('applications', 'created_at', 'max'),
            'created_at' => $this->created_at?->toISOString(),
        ];
    }
}
