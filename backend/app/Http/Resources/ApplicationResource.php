<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ApplicationResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->reference,
            'reference' => $this->reference,
            'type' => $this->type,
            'status' => $this->status,
            'target' => $this->target,
            'purpose' => $this->purpose,
            'input_data' => $this->input_data ?? [],
            'template' => $this->whenLoaded('template', fn () => $this->template ? [
                'id' => $this->template->id,
                'name' => $this->template->name,
                'fields' => $this->template->fields ?? [],
                'url' => \Illuminate\Support\Facades\Storage::disk('public')->url($this->template->file_path),
            ] : null),
            'reason' => $this->rejection_reason,
            'resubmission_allowed' => $this->resubmission_allowed,
            'resubmission_used_at' => $this->resubmission_used_at?->toISOString(),
            'student' => $this->whenLoaded('student', fn () => new UserResource($this->student)),
            'reviewer' => $this->whenLoaded('reviewer', fn () => new UserResource($this->reviewer)),
            'created_at' => $this->created_at?->toISOString(),
            'reviewed_at' => $this->reviewed_at?->toISOString(),
            'events' => $this->whenLoaded('events', fn () => $this->events->map(fn ($event) => [
                'event' => $event->event,
                'status' => $event->status,
                'note' => $event->note,
                'actor' => $event->actor?->name,
                'created_at' => $event->created_at?->toISOString(),
            ])),
        ];
    }
}
