<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Position;
use App\Models\Settings;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class SettingsController extends Controller
{
    public function index() {
        $positions = Position::latest('created_at')->get();
        $settings = Settings::first();

        return Inertia::render('admin/settings', [
            'position_list' => $positions,
            'settings' => $settings
        ]);
    }

    public function store_position(Request $request) {
        $name = $request->name;

        Position::create([
            'name' => $name
        ]);
    }
    public function update_admin_account(Request $request, $type) { 
        $response = ['message' => '', 'status' => 200];
        $user = auth()->user();

        if($request->type == 'username') {
            $username = $request->new_username;
            
            $user->update([ 
                'username' => $username 
            ]);
            
            $response['message'] = 'Username Updated Successfully';

        }if($request->type == 'password') {

            if(!Hash::check($request->current_password, $user->password)) 
                return response()->json('Current Password is Incorrect. Please Try Again', 400);
            
            $user->update([
                'password' => Hash::make($request->new_password)
            ]);
            $response['message'] = 'Password Updated Successfully';
        }

        return response()->json($response['message'], $response['status']);
    }

    public function update_about(Request $request) { }

    public function update_basic_info(Request $request) { }

    public function update_contact(Request $request) { }

    public function update_organizational_chart(Request $request, $type) { }
    
    public function update_admin_password(Request $request) { }


    public function destroy_position(Request $request) {
        Position::where('id', $request->id)->delete();
        return response()->json(['Selected Position Deleted Successfully', $request->all()]);
    }
    public function get_position() {
        return Position::latest('created_at')->get();
    }


}
