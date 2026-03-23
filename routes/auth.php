<?php

use App\Http\Controllers\Auth\BuildingController;
use App\Http\Controllers\Auth\ContactController;
use App\Http\Controllers\Auth\EmployeeController;
use App\Http\Controllers\Auth\EventController;
use App\Http\Controllers\Auth\FaqController;
use App\Http\Controllers\Auth\FeedbackController;
use App\Http\Controllers\Auth\FloorDirectoryController;
use App\Http\Controllers\Auth\MessageController;
use App\Http\Controllers\Auth\NewsAnnouncementsController;
use App\Http\Controllers\Auth\OrganizationalChartController;
use App\Http\Controllers\Auth\ServiceController;
use App\Http\Controllers\Auth\SettingsController;
use Illuminate\Support\Facades\Route;


Route::middleware('auth')->group(function() {

    $postRoutes = [
        
        [ 'route' => '/building/add', 'func' => [BuildingController::class, 'store'] ],
        [ 'route' => '/building/update', 'func' => [BuildingController::class, 'update'] ],
        [ 'route' => '/building/delete', 'func' => [BuildingController::class, 'destroy'] ],

        [ 'route' => '/floor-directory/add', 'func' => [FloorDirectoryController::class, 'store'] ],
        [ 'route' => '/floor-directory/update', 'func' => [FloorDirectoryController::class, 'update'] ],
        [ 'route' => '/floor-directory/delete', 'func' => [FloorDirectoryController::class, 'destroy'] ],

        [ 'route' => '/floor-directory/facility/add', 'func' => [FloorDirectoryController::class, 'store_facility'] ],
        [ 'route' => '/floor-directory/facility/update', 'func' => [FloorDirectoryController::class, 'update_facility'] ],
        [ 'route' => '/floor-directory/facility/delete', 'func' => [FloorDirectoryController::class, 'destroy_facility'] ],

        [ 'route' => '/organizational-chart/add', 'func' => [OrganizationalChartController::class, 'store'] ],
        [ 'route' => '/organizational-chart/update', 'func' => [OrganizationalChartController::class, 'update'] ],
        [ 'route' => '/organizational-chart/delete', 'func' => [OrganizationalChartController::class, 'destroy'] ],

        [ 'route' => '/employee/add', 'func' => [EmployeeController::class, 'store'] ],
        [ 'route' => '/employee/update', 'func' => [EmployeeController::class, 'update'] ],
        [ 'route' => '/employee/delete', 'func' => [EmployeeController::class, 'destroy'] ],
        [ 'route' => '/employee/delete/bulk', 'func' => [EmployeeController::class, 'destroy_all'] ],

        [ 'route' => '/service/add', 'func' => [ServiceController::class, 'store'] ],
        [ 'route' => '/service/update', 'func' => [ServiceController::class, 'update'] ],
        [ 'route' => '/service/delete', 'func' => [ServiceController::class, 'destroy'] ],
        [ 'route' => '/service/delete/bulk', 'func' => [ServiceController::class, 'destroy_all'] ],

        [ 'route' => '/news/add', 'func' => [NewsAnnouncementsController::class, 'store_news'] ],
        [ 'route' => '/news/update', 'func' => [NewsAnnouncementsController::class, 'update_news'] ],
        [ 'route' => '/news/delete', 'func' => [NewsAnnouncementsController::class, 'destroy_news'] ],
        [ 'route' => '/news/delete/bulk', 'func' => [NewsAnnouncementsController::class, 'destroy_all_news'] ],

        [ 'route' => '/announcement/add', 'func' => [NewsAnnouncementsController::class, 'store_announcement'] ],
        [ 'route' => '/announcement/update', 'func' => [NewsAnnouncementsController::class, 'update_announcement'] ],
        [ 'route' => '/announcement/delete', 'func' => [NewsAnnouncementsController::class, 'destroy_announcement'] ],
        [ 'route' => '/announcement/delete/bulk', 'func' => [NewsAnnouncementsController::class, 'destroy_all_announcement'] ],

        [ 'route' => '/event/add', 'func' => [EventController::class, 'store'] ],
        [ 'route' => '/event/update', 'func' => [EventController::class, 'update'] ],
        [ 'route' => '/event/delete', 'func' => [EventController::class, 'destroy'] ],


        [ 'route' => '/faqs/add', 'func' => [FaqController::class, 'store'] ],
        [ 'route' => '/faqs/update', 'func' => [FaqController::class, 'update'] ],
        [ 'route' => '/faqs/delete', 'func' => [FaqController::class, 'destroy'] ],
        [ 'route' => '/faqs/delete/bulk', 'func' => [FaqController::class, 'destroy_all'] ],

        [ 'route' => '/messages/reply', 'func' => [MessageController::class, 'reply'] ],
        [ 'route' => '/messages/delete', 'func' => [MessageController::class, 'destroy'] ],
        [ 'route' => '/messages/delete/bulk', 'func' => [MessageController::class, 'destroy_all'] ],

        [ 'route' => '/contact/add', 'func' => [ContactController::class, 'store'] ],
        [ 'route' => '/contact/update', 'func' => [ContactController::class, 'update'] ],
        [ 'route' => '/contact/delete', 'func' => [ContactController::class, 'destroy'] ],

        [ 'route' => '/settings/account/{type}/update', 'func' => [SettingsController::class, 'update_admin_account'] ],
        [ 'route' => '/settings/position/add', 'func' => [SettingsController::class, 'store_position'] ],
        [ 'route' => '/settings/position/update', 'func' => [SettingsController::class, 'update_position'] ],
        [ 'route' => '/settings/position/delete', 'func' => [SettingsController::class, 'destroy_position'] ],
        [ 'route' => '/settings/about/update', 'func' => [SettingsController::class, 'update_about'] ],
        [ 'route' => '/settings/basic-info/update', 'func' => [SettingsController::class, 'update_basic_info'] ],
        [ 'route' => '/settings/client-satisfaction/update', 'func' => [SettingsController::class, 'update_client_satisfaction_link'] ],
        [ 'route' => '/settings/contact/update', 'func' => [SettingsController::class, 'update_contact'] ],
        [ 'route' => '/settings/organizational-chart/{type}/update', 'func' => [SettingsController::class, 'update_organizational_chart'] ],

    ];

    foreach($postRoutes as $pr) Route::post($pr['route'], $pr['func']);
    
});

Route::middleware('auth')->get('/messages/list/{type}', [MessageController::class, 'get_messages']);