<?php

use App\Http\Controllers\Api\V1\AdminController;
use App\Http\Controllers\Api\V1\ApplicationController;
use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\TemplateController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::prefix('auth')->group(function () {
        Route::post('/register', [AuthController::class, 'register'])->middleware('throttle:5,1');
        Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:8,1');
        Route::post('/forgot-password', [AuthController::class, 'forgotPassword'])->middleware('throttle:3,1');
        Route::post('/reset-password', [AuthController::class, 'resetPassword'])->middleware('throttle:5,1');

        Route::middleware('auth:sanctum')->group(function () {
            Route::get('/me', [AuthController::class, 'me']);
            Route::patch('/me', [AuthController::class, 'updateProfile']);
            Route::post('/logout', [AuthController::class, 'logout']);
        });
    });

    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/applications', [ApplicationController::class, 'index']);
        Route::get('/applications/{application}', [ApplicationController::class, 'show']);
        Route::get('/applications/{application}/document', [ApplicationController::class, 'downloadDocument']);
        Route::get('/templates', [TemplateController::class, 'index']);
        Route::middleware('role:student')->post('/applications', [ApplicationController::class, 'store']);

        Route::prefix('admin')->middleware('role:admin')->group(function () {
            Route::get('/dashboard', [AdminController::class, 'dashboard']);
            Route::get('/students', [AdminController::class, 'students']);
            Route::get('/applications', [ApplicationController::class, 'index']);
            Route::patch('/applications/{application}/decision', [ApplicationController::class, 'decide']);
            Route::post('/templates', [TemplateController::class, 'store']);
            Route::patch('/templates/{template}', [TemplateController::class, 'update']);
            Route::delete('/templates/{template}', [TemplateController::class, 'destroy']);
        });
    });
});
