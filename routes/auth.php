<?php

use App\Http\Controllers\Auth\BuildingController;
use App\Http\Controllers\Auth\DepartmentController;
use App\Http\Controllers\Auth\EmployeeController;
use App\Http\Controllers\Auth\FaqController;
use App\Http\Controllers\Auth\FloorDirectoryController;
use App\Http\Controllers\Auth\SettingsController;
use App\Models\User;
use Illuminate\Support\Facades\Route;


Route::middleware('auth')->group(function() {

    $postRoutes = [
        [ 'route' => '/employee/add', 'func' => [EmployeeController::class, 'store'] ],
        [ 'route' => '/employee/update', 'func' => [EmployeeController::class, 'update'] ],
        [ 'route' => '/employee/delete', 'func' => [EmployeeController::class, 'destroy'] ],

        [ 'route' => '/building/add', 'func' => [BuildingController::class, 'store'] ],
        [ 'route' => '/building/update', 'func' => [BuildingController::class, 'update'] ],
        [ 'route' => '/building/delete', 'func' => [BuildingController::class, 'destroy'] ],

        [ 'route' => '/floor-directory/add', 'func' => [FloorDirectoryController::class, 'store'] ],
        [ 'route' => '/floor-directory/update', 'func' => [FloorDirectoryController::class, 'update'] ],
        [ 'route' => '/floor-directory/delete', 'func' => [FloorDirectoryController::class, 'destroy'] ],



        [ 'route' => '/floor-directory/facility/add', 'func' => [FloorDirectoryController::class, 'store_facility'] ],
        [ 'route' => '/floor-directory/facility/update', 'func' => [FloorDirectoryController::class, 'update_facility'] ],
        [ 'route' => '/floor-directory/facility/delete', 'func' => [FloorDirectoryController::class, 'destroy_facility'] ],

        [ 'route' => '/faqs/add', 'func' => [FaqController::class, 'store'] ],
        [ 'route' => '/faqs/update', 'func' => [FaqController::class, 'update'] ],
        [ 'route' => '/faqs/delete', 'func' => [FaqController::class, 'destroy'] ],

        [ 'route' => '/settings/account/{type}/update', 'func' => [SettingsController::class, 'update_admin_account'] ],
        [ 'route' => '/settings/position/add', 'func' => [SettingsController::class, 'store_position'] ],
        [ 'route' => '/settings/position/delete', 'func' => [SettingsController::class, 'destroy_position'] ],

    ];

    foreach($postRoutes as $pr) Route::post($pr['route'], $pr['func']);
    
});
