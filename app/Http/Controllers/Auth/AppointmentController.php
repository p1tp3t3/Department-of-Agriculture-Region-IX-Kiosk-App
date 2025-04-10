<?php

namespace App\Http\Controllers\Auth;

use App\Events\AppointmentRequest;
use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Carbon\Carbon;


class AppointmentController extends Controller
{
    public function index(Request $request) {
        $isPrefect = (auth()->user()->user_type == 'prefect') ? 'prefect' : 'other';
        $props = [
            'user' => auth()->user(),
            'appointment_list' => self::getAppointment($request),
            'user_upcoming_appointment' => ($isPrefect != 'prefect') ? self::getUpcomingAppointmentList(auth()->user()->id) : null
        ];
        if(auth()->user()->user_type == 'prefect') {
            $props = array_merge($props, [
                'appointment_request_list' => self::getReqList(),
                'student_parent_list' => User::whereIn('user_type', ['student', 'parent'])->get()
            ]);
        }
        return Inertia::render("$isPrefect/appointment",  $props);
    }
    public function storeRequest(Request $request) {
        $timestamp = Carbon::createFromFormat('Y-m-d H:i:s', "{$request->date_appoint} {$request->time_start}:00")
                           ->timestamp;
        $datetime = Carbon::createFromTimestamp($timestamp)
                          ->toDateTimeString();
        if(auth()->user()->user_type != 'prefect') {
            
            $senderDetails = [
                'user_id' => $request->user_id,
                'request_type' => $request->type,
                'date_time_appoint' => $datetime,
                'description' => $request->reason
            ];

            \App\Models\AppointmentRequest::create($senderDetails);
            
            $req = self::getReqList();

            $prefect = User::where('user_type', 'prefect')
                           ->where('activate', true)
                           ->first();
            broadcast(new AppointmentRequest($req, $prefect->id));
        }else {
            Appointment::create([
                'user_id' => $request->user_id,
                'date_time_appoint' => $request->date_time_appoint,
                'description' => $request->reason
            ]);
        }
    }
    public function confirmAppointmentRequest($type, $reqId, Request $request) {
        $appointmentReq = new \App\Models\AppointmentRequest();
        $newAppointmentReq = $appointmentReq;


        if($type != 'cancel') {
            $newAppointmentReq->where('id', $reqId)
                              ->update(['confirmed' => TRUE]);
            $newAppointmentReq = $appointmentReq->where('id', $reqId)
                                ->first();
        }
        
        switch($type) {
            case 'sched':
                $lastIndex = Appointment::insertGetId([
                    'user_id' => $newAppointmentReq->user_id,
                    'date_time_appoint' => $newAppointmentReq->date_time_appoint,
                    'description' => $newAppointmentReq->description
                ]);
                $newAppointmentReq
                    ->where('id', $reqId)
                    ->update(['appointment_id' => $lastIndex]);
                break;
            case 'resched':
                Appointment::where('id', $newAppointmentReq->appointment_id)
                           ->update([
                               'date_time_appoint' => $newAppointmentReq->date_time_appoint,
                           ]);
                break;
            case 'cancel':
                Appointment::where('id', $newAppointmentReq->appointment_id)
                           ->update(['canceled_at' => now()]);
                break;
        }
        $req = new \App\Models\AppointmentRequest();
        return response()->json([
            'appointment_request' => $req->with('user')
                                        ->where('appointment_id', NULL)
                                        ->latest('created_at')
                                        ->get()
                                        ->toArray(),
            'appointment_list' => self::getAppointment($request)->toArray()
        ]);
    }
    public function cancelAppointmentRequest($reqId) {
        $appointmentReq = new \App\Models\AppointmentRequest();
        $appointmentReq->where('id', $reqId)
                       ->delete();
    }
    public function getReqList($reqId = null) {
        $appointmentReq = new \App\Models\AppointmentRequest();
        $appointmentReq = $appointmentReq->with('user');

        if($reqId == null) {
            return $appointmentReq->where('appointment_id', NULL)
                                  ->latest('created_at')
                                  ->get()
                                  ->toArray();
        }else {
            return $appointmentReq->where('id', $reqId)->first();
        }
    }
    public function getUpcomingAppointmentList($id) {
        return User::with(['appointment' => function($q) {
                       $q->whereRaw('date_time_appoint BETWEEN NOW() AND date_time_appoint')
                         ->latest('created_at')
                         ->get();
                   }])
                   ->where('id', $id)
                   ->get();
    }
    public function getAppointment(Request $request) {
        $mY = $request->has('month_year');
        if(!$mY) {
            $mY = Carbon::parse(now())
                        ->format('m-Y');
        }else {
            $mY = $request->month_year;
        }
        $data = Appointment::with('user')
                           ->where(DB::raw("DATE_FORMAT(date_time_appoint, '%m-%Y')"), $mY);
        $data = (!$mY) ? $data->get()->toArray() : $data->get();
        return $data;
    }
}
