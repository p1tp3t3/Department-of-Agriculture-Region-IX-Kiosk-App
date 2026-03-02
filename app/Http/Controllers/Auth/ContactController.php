<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Contact;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Inertia\Inertia;

class ContactController extends Controller
{
    public function index() {
        $contacts = Contact::latest('created_at')->get();

        return Inertia::render('admin/contact', [
            'contact_list' => $contacts
        ]);
    }

    public function store(Request $request) {
        DB::beginTransaction();
        try {
            $request->validate([
                'label' => 'required',
                'info' => 'required',
            ]);
            $icon = $request->has('icon') ? $request->file('icon') : null;
            $iconFileName = is_null($icon) ? null : "icon_" . uniqid() . '.' . $icon->getClientOriginalExtension();
            Contact::create([
                'label' => $request->label,
                'icon' => $iconFileName,
                'info' => $request->info,
                'link' => $request->link 
            ]);
            if(!is_null($icon)) File::put(public_path("images/contact-icon/$iconFileName"), $icon->getContent());
            DB::commit();    
            return response()->json([
                'message' => 'New Contact Has Been Created Successfully',
                'list' => []
            ]);
        }catch(Exception $x) {
            DB::rollBack();
            return response()->json([
                'message' => 'There Was An Error While Creating New Contact',
                'error' => $x->getMessage()
            ], 500);
        }
    }
    public function update(Request $request) {

    }
    public function destroy(Request $request) {

    }
}
