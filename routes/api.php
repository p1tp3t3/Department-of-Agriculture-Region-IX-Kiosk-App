<?php

use App\Http\Controllers\Auth\FloorDirectoryController;
use App\Http\Controllers\Auth\ServiceController;
use App\Http\Controllers\Auth\SettingsController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::prefix('/api')->group(function() {
    $routes = [
        [ 'route' => '/all-employee/list', 'func' => [SettingsController::class, 'get_employee'] ],
        [ 'route' => '/all-building/list', 'func' => [FloorDirectoryController::class, 'get_building'] ],
        [ 'route' => '/all-floor/list', 'func' => [FloorDirectoryController::class, 'get_floor'] ],
        [ 'route' => '/all-facility/list', 'func' => [FloorDirectoryController::class, 'get_facility'] ],
        [ 'route' => '/department/list', 'func' => [FloorDirectoryController::class, 'get_department'] ],
        [ 'route' => '/service/{id}', 'func' => [ServiceController::class, 'get_service'] ],
        [ 'route' => '/position/list', 'func' => [SettingsController::class, 'get_position'] ],
    ];
    
    foreach($routes as $r) Route::get($r['route'], $r['func']);
});

