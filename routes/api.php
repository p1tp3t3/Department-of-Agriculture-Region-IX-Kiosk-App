<?php

use App\Http\Controllers\Auth\EventController;
use App\Http\Controllers\Auth\FloorDirectoryController;
use App\Http\Controllers\Auth\MessageController;
use App\Http\Controllers\Auth\ServiceController;
use App\Http\Controllers\Auth\SettingsController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

$routes = [
    [ 'route' => '/all-employee/list', 'func' => [SettingsController::class, 'get_employee'] ],
    [ 'route' => '/all-building/list', 'func' => [FloorDirectoryController::class, 'get_building'] ],
    [ 'route' => '/all-facility/list', 'func' => [FloorDirectoryController::class, 'get_facility'] ],
    [ 'route' => '/department/list', 'func' => [FloorDirectoryController::class, 'get_department'] ],
    [ 'route' => '/service/{id}', 'func' => [ServiceController::class, 'get_service'] ],
    [ 'route' => '/position/list', 'func' => [SettingsController::class, 'get_position'] ],
    [ 'route' => '/floor-directory/{f_id}', 'func' => [FloorDirectoryController::class, 'get_floor'] ],
    [ 'route' => '/event/list/{date}', 'func' => [EventController::class, 'get_event'] ],
    [ 'route' => '/event/view/{date}', 'func' => [EventController::class, 'get_event_list'] ],
];

foreach($routes as $r) Route::get($r['route'], $r['func']);
