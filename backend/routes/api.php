<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\VolunteerController;
use App\Http\Controllers\Api\VolunteerStatsController;

Route::prefix('auth')->group(function () {
    Route::post('/login', [AuthController::class, 'login']);
    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);
    });
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/volunteers/stats', [VolunteerStatsController::class, 'show']);
    Route::patch('/volunteers/{volunteer}/toggle-status', [VolunteerController::class, 'toggleStatus']);
    Route::patch('/volunteers/{volunteer}/status', [VolunteerController::class, 'status']);
    Route::apiResource('volunteers', VolunteerController::class);
});

