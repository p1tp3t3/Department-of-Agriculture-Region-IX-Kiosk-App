<?php

namespace App\Http\Controllers;

use App\Events\CallInStudent;
use App\Events\NotifyUser;
use App\Models\Notifications;
use Illuminate\Http\Request;

class NotificationController extends Controller
{
    public function notifyCallIn(Request $request) {
        //self::store($request, 'call_in');
        $data = [
            'notif_type' => 'call_in',
            'sender_id' => $request->sender_id,
            'receiver_id' => $request->receiver_id,
            'content' => $request->call_in_reason,
            'notify_program_head' => $request->notify_program_head,
            'notify_faculty' => $request->notify_faculty,
            'read_since' => NULL,
        ];
        broadcast(new CallInStudent($data));
    }
    public function notifyComplaint(Request $request) {
        self::store($request, 'complaint');
        broadcast(new NotifyUser());
    }
    public function notifyViolation(Request $request) {
        self::store($request, 'violation');
        broadcast(new NotifyUser());
    }
    public function notifyReferral(Request $request) {
        self::store($request, 'referral');
        broadcast(new NotifyUser());
    }
    public function notifyAdmission(Request $request) {
        self::store($request, 'admission');
        broadcast(new NotifyUser());
    }
    public function notifyAppointment(Request $request) {
        self::store($request, type: 'appointment');
        broadcast(new NotifyUser());
    }
    public function notifyGatePass(Request $request) {
        self::store($request, 'gate_pass');
        broadcast(new NotifyUser());
    }
    public function store($request, $type) {
        $data = [
            'notif_type' => $type,
            'sender_id' => $request->sender,
            'receiver_id' => $request->receiver,
            'content' => $request->content,
            'read_since' => NULL,
        ];
        Notifications::create($data);
    }
    public function getNotif($userId) {
        return Notifications::where('receiver_id', $userId)
                            ->latest('created_at')
                            ->toArray();
    }
}
