<?php

use App\Http\Controllers\Auth\FloorDirectoryController;
use App\Http\Controllers\Auth\SettingsController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


Route::get('/api/all-building/list', [FloorDirectoryController::class, 'get_building']);
Route::get('/api/all-floor/list', [FloorDirectoryController::class, 'get_floor']);
Route::get('/api/all-facility/list', [FloorDirectoryController::class, 'get_facility']);
Route::get('/api/department/list', [FloorDirectoryController::class, 'get_department']);

Route::get('/api/position/list', [SettingsController::class, 'get_position']);