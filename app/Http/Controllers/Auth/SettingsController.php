<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\OrganizationInfo;
use App\Models\Position;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class SettingsController extends Controller
{
    public function index() {
        $positions = self::get_position();
        $settings = OrganizationInfo::first();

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

        return response()->json([
            'message' => 'New Position Has Been Created Successfully',
            'list' => self::get_position()
        ]);
    }
    public function update_position(Request $request) {
        $name = $request->name;

        Position::where('id', $request->id)->update([
            'name' => $name
        ]);

        return response()->json([
            'message' => 'Selected Position Has Been Created Successfully',
            'list' => self::get_position()
        ]);
    }
    
    public function update_admin_account(Request $request, $type) { 
        $response = ['message' => '', 'status' => 200];
        $user = auth()->user();

        if($request->type == 'username') {
            $username = $request->username;
            
            $user->update([ 
                'username' => $username 
            ]);
            
            $response['message'] = 'Username Updated Successfully';

        }if($request->type == 'password') {
            if(!Hash::check($request->current_password, $user->password)) 
                return response()->json([
                    'current_password' => 'Current Password is Incorrect. Please Try Again'
                ], 500);
            if($request->confirm_password != $request->new_password)
                return response()->json([
                    'new_password' => 'New Password is Not Match to the Password Confirmation. Please Try Again'
                ], 500);
            
            $user->update([
                'password' => Hash::make($request->new_password)
            ]);
            $response['message'] = 'Password Updated Successfully';
        }

        return response()->json($response['message'], $response['status']);
    }
    public function update_about(Request $request) {
        OrganizationInfo::updateOrInsert(
        ['id' => 1],
        [
            'about' => $request->about
        ]);

        return response()->json([
            'message' => 'About Section Has Been Updated Successfully'
        ]);
    }

    public function update_basic_info(Request $request) {
        $targetCol = $request->type;
        OrganizationInfo::updateOrInsert(
        ['id' => 1],
        [
            $targetCol => request($targetCol)
        ]);
        return response()->json([
            'message' => 'New ' . ucwords($request->type) . ' Has Been Updated Successfully'
        ]);
    }

    public function update_client_satisfaction_link(Request $request) {
        OrganizationInfo::updateOrInsert(
        ['id' => 1],
        [
            'client_satisfaction_link' => $request->link
        ]);
        return response()->json([
            'message' => 'New Client Satisfaction Link Has Been Updated Successfully'
        ]);
    }

    
    public function destroy_position(Request $request) {
        self::delete_employee_profile($request->id, 'position');
        Position::where('id', $request->id)->delete();
        return response()->json([
            'message' => 'Selected Position Deleted Successfully', 
            'list' => self::get_position()
        ]);
    }
    private function delete_employee_profile($id, $relation) {
        $employees = Employee::with($relation)
                             ->whereHas($relation, function($q) use($id) {
                                $q->where('id', $id);
                             })->get(['profile_picture'])
                             ->toArray();

        foreach($employees as $p)
            File::delete(public_path("images/profile-pic/{$p['profile_picture']}"));
    }
    
    public function get_position() {
        return Position::latest('created_at')->get()->map(fn($d) => [
            'id' => $d->id,
            'name' => $d->name,
            'created_at' => Carbon::parse($d->created_at)->format('M d, Y (h:i A)')
        ]);
    }
}
