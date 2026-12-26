<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Models\Application;
use App\Models\User;

class AdminController extends Controller
{
    public function dashboard()
    {
        return response()->json([
            'data' => [
                'total' => Application::count(),
                'by_status' => Application::query()->selectRaw('status, count(*) as total')->groupBy('status')->pluck('total', 'status'),
                'by_type' => Application::query()->selectRaw('type, count(*) as total')->groupBy('type')->pluck('total', 'type'),
                'pending' => Application::where('status', 'pending')->count(),
            ],
        ]);
    }

    public function students(\Illuminate\Http\Request $request)
    {
        $students = User::query()
            ->where('role', 'student')
            ->withCount('applications')
            ->withMax('applications', 'created_at')
            ->orderBy('name')
            ->paginate(min(100, max(1, $request->integer('per_page', 20))));

        return UserResource::collection($students);
    }
}
