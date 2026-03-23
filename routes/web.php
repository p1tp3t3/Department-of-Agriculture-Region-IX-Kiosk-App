<?php
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\BuildingController;
use App\Http\Controllers\Auth\ContactController;
use App\Http\Controllers\Auth\DashboardController;
use App\Http\Controllers\Auth\EmployeeController;
use App\Http\Controllers\Auth\EventController;
use App\Http\Controllers\Auth\FaqController;
use App\Http\Controllers\Auth\FeedbackController;
use App\Http\Controllers\Auth\FloorDirectoryController;
use App\Http\Controllers\Auth\MessageController;
use App\Http\Controllers\Auth\NewsAnnouncementsController;
use App\Http\Controllers\Auth\OrganizationalChartController;
use App\Http\Controllers\OTPVerificationController;
use App\Http\Controllers\Auth\ServiceController;
use App\Http\Controllers\Auth\SettingsController;
use App\Http\Controllers\Auth\SurveyController;
use App\Http\Controllers\ClientController;
use App\Http\Controllers\PasswordRecoverController;
use App\Http\Middleware\OTPVerified;
use Illuminate\Support\Facades\Route;


Route::controller(ClientController::class)->group(function() {
    $routes = [
        [ 'route' => '/' , 'func' => 'index' ],
        [ 'route' => '/home' , 'func' => 'index' ],
        [ 'route' => '/overview/dashboard' , 'func' => 'dashboard_index' ],
        [ 'route' => '/overview/service' , 'func' => 'service_index' ],
        [ 'route' => '/overview' , 'func' => 'basic_info_index' ],
        [ 'route' => '/overview/basic-info' , 'func' => 'basic_info_index' ],
        [ 'route' => '/overview/building' , 'func' => 'building_index' ],
        [ 'route' => '/overview/building/{b_id}/floor-directory' , 'func' => 'floor_directory_index' ],
        [ 'route' => '/overview/building/{b_id}/facility/{f_id}' , 'func' => 'facility_index' ],
        [ 'route' => '/overview/external-service' , 'func' => 'external_service_index' ],
        [ 'route' => '/overview/organizational-chart' , 'func' => 'organizational_chart_index' ],
        [ 'route' => '/overview/employees' , 'func' => 'employees_index' ],
        [ 'route' => '/overview/news-and-announcements' , 'func' => 'news_announcement_index' ],
        [ 'route' => '/overview/event' , 'func' => 'event_index' ],
        [ 'route' => '/overview/faq' , 'func' => 'faq_index' ],
        [ 'route' => '/overview/contact' , 'func' => 'contact_index' ],
        [ 'route' => '/overview/survey', 'func' => 'survey_index' ]
    ];

    foreach($routes as $r) Route::get($r['route'], $r['func']);
});
Route::middleware('guest')->group(function($r) {
    $r->get('/login', [AuthenticatedSessionController::class, 'index'])->name('login');
    $r->get('/otp-verification', [OTPVerificationController::class, 'index'])->name('otp');
    $r->post('/otp-verification/verify', [OTPVerificationController::class, 'verify'])->name('otp-verify');
});

Route::post('/messages/send', [MessageController::class, 'store']);

Route::middleware(['guest', OTPVerified::class])->group(function($r) {
    $r->get('/password-recovery', [PasswordRecoverController::class, 'index']);
    $r->post('/password/update', [PasswordRecoverController::class, 'update']);
});

Route::post('/log-in', [AuthenticatedSessionController::class, 'store'])->name('log-in');

Route::middleware('auth')->group(function() {
    $routes = [
        [ 'route' => '/dashboard', 'func' => [DashboardController::class, 'index'] ],
        [ 'route' => '/employee', 'func' => [EmployeeController::class, 'index'] ],
        [ 'route' => '/organizational-chart', 'func' => [OrganizationalChartController::class, 'index'] ],
        [ 'route' => '/building', 'func' => [BuildingController::class, 'index'] ],
        [ 'route' => '/building/{b_id}/floor-directory/{f_id}', 'func' => [FloorDirectoryController::class, 'index'] ],
        [ 'route' => '/service', 'func' => [ServiceController::class, 'index'] ],
        [ 'route' => '/news-and-announcements', 'func' => [NewsAnnouncementsController::class, 'index'] ],
        [ 'route' => '/events', 'func' => [EventController::class, 'index'] ],
        [ 'route' => '/faqs', 'func' => [FaqController::class, 'index'] ],
        [ 'route' => '/faqs/qrcode/file/{id}', 'func' => [FaqController::class, 'get_file'] ],
        [ 'route' => '/messages', 'func' => [MessageController::class, 'index'] ],
        [ 'route' => '/settings', 'func' => [SettingsController::class, 'index'] ],
        [ 'route' => '/contacts', 'func' => [ContactController::class, 'index'] ],
        [ 'route' => '/logout', 'func' => [AuthenticatedSessionController::class, 'destroy'] ],
    ];

    foreach($routes as $r) Route::get($r['route'], $r['func']);

});

require __DIR__ . '/auth.php';