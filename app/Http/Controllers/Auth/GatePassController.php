<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\GatePass;
use App\Models\GatePassReason;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use SimpleSoftwareIO\QrCode\Facades\QrCode;

class GatePassController extends Controller
{
    public function index() {
        $isPrefect = self::isPrefect() ? 'prefect' : 'other';
        return Inertia::render("$isPrefect/gatepass", [
            'user' => auth()->user(),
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
        $lastIndex = GatePass::insertGetId([
            'user_id' => $request->user_id,
            'confirmed' => NULL,
        ]); 
        $reasons = $request->gatepass_reason;
        if(isset($reasons) || !empty($request->other_reason)) {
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
    }
    public function approveRequest($id) {
        $gatepass = GatePass::where('id', $id);
        $user = User::find($gatepass->first()->username);
        $expDate = now()->copy()->addDays(3)->toDateTimeString();
        $uId = uniqid();
        $source = "$id-$uId";
        $path = public_path("user-assets/$user/gatepass/$source.png");
        QrCode::format('png')
              ->size(600)
              ->generate($source, $path);

        $gatepass->update([
            'confirmed' => TRUE, 
            'qrcode_source_code' => $source,
            'expiration_date' => $expDate
        ]);
        return response()->json([
            'requests' => self::getAllGatePassRequest()->toArray(),
            'gatepass_list' => self::getAllGatePass()->toArray(),
        ]);
    }
    public function disapproveRequest($id) {
        GatePass::where('id', $id)
                ->delete();
        
        return response()->json([
            'requests' => self::getAllGatePassRequest()->toArray()
        ]);
    }
    public function getAllGatePassRequest() {
        return GatePass::where('confirmed', NULL)
                       ->latest('created_at')
                       ->get();
    }
    public function getAllGatePass() {
        return GatePass::where('confirmed', '!=', NULL)
                       ->latest('confirmed_at')
                       ->get();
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
}
