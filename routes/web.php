<?php
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\BuildingController;
use App\Http\Controllers\Auth\DashboardController;
use App\Http\Controllers\Auth\DepartmentController;
use App\Http\Controllers\Auth\EmployeeController;
use App\Http\Controllers\Auth\EventController;
use App\Http\Controllers\Auth\FaqController;
use App\Http\Controllers\Auth\FloorDirectoryController;
use App\Http\Controllers\Auth\NewsAnnouncementsController;
use App\Http\Controllers\Auth\ServiceController;
use App\Http\Controllers\Auth\SettingsController;
use App\Http\Controllers\ClientController;
use Illuminate\Support\Facades\Route;


Route::controller(ClientController::class)->group(function() {
    Route::get('/', 'index');
});
Route::middleware('guest')->get('/login', [AuthenticatedSessionController::class, 'index'])->name('login');

Route::post('/log-in', [AuthenticatedSessionController::class, 'store'])
->name('log-in');

Route::middleware('auth')->group(function() {

    $routes = [
        [ 'route' => '/dashboard', 'func' => [DashboardController::class, 'index'] ],
        [ 'route' => '/employee', 'func' => [EmployeeController::class, 'index'] ],
        [ 'route' => '/building', 'func' => [BuildingController::class, 'index'] ],
        [ 'route' => '/building/{b_id}/floor-directory/{f_id}', 'func' => [FloorDirectoryController::class, 'index'] ],
        [ 'route' => '/service', 'func' => [ServiceController::class, 'index'] ],
        [ 'route' => '/news-and-announcements', 'func' => [NewsAnnouncementsController::class, 'index'] ],
        [ 'route' => '/events', 'func' => [EventController::class, 'index'] ],
        [ 'route' => '/faqs', 'func' => [FaqController::class, 'index'] ],
        [ 'route' => '/faqs/qrcode/file/{id}', 'func' => [FaqController::class, 'get_file'] ],
        [ 'route' => '/settings', 'func' => [SettingsController::class, 'index'] ],
        [ 'route' => '/logout', 'func' => [AuthenticatedSessionController::class, 'destroy'] ],
    ];

    foreach($routes as $r) Route::get($r['route'], $r['func']);

});

require __DIR__ . '/auth.php';