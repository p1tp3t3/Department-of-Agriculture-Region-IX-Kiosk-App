<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\GatePass;
use App\Models\GatePassReason;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use PHPQRCode\QRcode;

class GatePassController extends Controller
{
    public function index() {
        $isPrefect = self::isPrefect() ? 'prefect' : 'other';
        return Inertia::render("$isPrefect/gatepass", [
            'user' => auth()->user(),
            'gatepass_request_list' => self::getAllGatePassRequest(),
            'user_gatepass' => self::getGatePass(auth()->user()->user_id)
        ]);
    }
    public function qrcodeIndex() {
        return Inertia::render('other/gatepass-qr-scanner');
    }
    public function prefectIndex() {
        return Inertia::render('prefect/gatepass', [
            'user' => auth()->user(),
        ]);
    }
    public function gatepassRequest(Request $request) {
        $reasons = $request->reason;
        $lastIndex = GatePass::insertGetId([
            'user_id' => $request->user_id,
            'confirmed' => NULL,
            'qrcode_source_code' => NULL,
        ]); 
        if((!empty($request->other_reason))) {
            array_push($reasons, $request->other_reason);
        }
        foreach($reasons as $r) {
            GatePassReason::create([
                'gatepass_id' => $lastIndex,
                'reason' => $r,
            ]);
        }
    }
    public function approveGatePassRequest($id) {
        $gatepass = GatePass::with('user')->where('id', $id);
        $username = $gatepass->first()->user->username;
        $expDate = now()->copy()->addDays(3)->toDateTimeString();
        $uId = uniqid();
        $source = "$id-$uId";
        $path = public_path("user-assets/$username/gatepasses/$source.png");

        QRcode::png($source, $path, size: 600, margin: 2);

        $gatepass->update([
            'confirmed' => TRUE, 
            'qrcode_source_code' => $source,
            'date_time_expiration' => $expDate
        ]);
        return response()->json([
            'requests' => self::getAllGatePassRequest()->toArray(),
        ]);
    }
    public function disapproveGatePassRequest($id) {
        GatePass::where('id', $id)
                ->delete();
        
        return response()->json([
            'requests' => self::getAllGatePassRequest()->toArray()
        ]);
    }
    public function getGatePass($id) {
        return User::with('gatepass')
                   ->where('user_id', $id)
                   ->first();
    }
    public function validateGatePassQRCode($source) {
        $gatepass = GatePass::with('user')
                            ->where('qrcode_source_code', $source);

        return response()->json([
            'valid' => $gatepass->exists(),
            'user' => ($gatepass->exists())
                      ? $gatepass->first()
                                 ->toArray()
                      : NULL
        ]);
    }
    private function isPrefect() {
        return auth()->user()->user_type == 'prefect';
    }
    public function getAllGatePassRequest() {
        return GatePass::with('user')
                       ->where('confirmed', NULL)
                       ->latest('created_at')
                       ->get();
    }
}
