<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\OrganizationInfo;
use App\Models\Position;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class SettingsController extends Controller
{
    public function index() {
        $positions = Position::latest('created_at')->get();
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
            'list' => Position::latest('created_at')->get()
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
                return response()->json('Current Password is Incorrect. Please Try Again', 500);
            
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
        $file = $request->file($request->type);
        $newFileName = 'info_' . uniqid() . '.' . $file->getClientOriginalExtension();
        $orgInfo = new OrganizationInfo();
        $targetCol = $request->type . '_picture';
        if(sizeOf($orgInfo->get()) != 0) {
            $oldFileName = $orgInfo->get()->toArray()[0][$targetCol];

            File::delete(public_path("images/org-info/$oldFileName"));
        }
        File::put(public_path("images/org-info/$newFileName"), $file->getContent());
        OrganizationInfo::updateOrInsert(
        ['id' => 1],
        [
            $targetCol => $newFileName
        ]);
        return response()->json([
            'message' => 'New ' . ucwords($request->type) . ' Has Been Updated Successfully'
        ]);
    }
    
    public function destroy_position(Request $request) {
        Position::where('id', $request->id)->delete();
        return response()->json([
            'message' => 'Selected Position Deleted Successfully', 
            'list' => Position::latest('created_at')->get()
        ]);
    }
    
    public function get_position() {
        return Position::latest('created_at')->get();
    }
}
