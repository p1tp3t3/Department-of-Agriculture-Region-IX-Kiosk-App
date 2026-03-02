<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Facility;
use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Inertia\Inertia;

class ServiceController extends Controller
{
    public function index() {
        $services = Service::with('facility')->latest('created_at')->get()->map(fn($d) => [ 'id' => $d->id, 'name' => $d->name, 'department' => $d->facility->name, 'description' => $d->description, 'pdf_file' => $d->pdf_file ]);
        $facilities = Facility::get()->map(fn($d) => [ 'id' => $d->id, 'name' => $d->name ]);

        return Inertia::render('admin/service', [
            'facility_list' => $facilities,
            'service_list' => $services
        ]);
    }

    public function store(Request $request) { 
        DB::beginTransaction();
        try {
            $request->validate([
                'name' => 'required|string',
                'department' => 'required',
                'description' => 'required|string',
                'file' => 'file|mimes:pdf|max:2048',
            ]);
            $pdf = $request->file('file');
            $data = [
                'name' => $request->name,
                'facility_id' => $request->department,
                'description' => $request->description,
                'pdf_file' => 'service_' . uniqid() . '.' . $pdf->getClientOriginalExtension(),
            ];
            Service::create($data);

            File::put(public_path("services/{$data['pdf_file']}"), $pdf->getContent());

            DB::commit();
            return response()->json('Service created successfully', 201);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json('Failed to create service: ' . $e->getMessage(), 500);
        }
    }

    public function update(Request $request) {
        DB::beginTransaction();
        try {
            $request->validate([
                'id' => 'required|numeric|exists:services,id',
                'name' => 'required|string',
                'type' => 'required|in:internal,external',
                'description' => 'required|string',
                'file' => 'nullable|file|mimes:pdf|max:2048',
            ]);
            $data = [
                'name' => $request->name,
                'type' => $request->type,
                'description' => $request->description,
            ];

            if ($request->hasFile('file')) {
                File::delete(public_path("services/{$request->existing_file_name}"));
                File::put(public_path("services/{$request->file->getClientOriginalName()}"), $request->file->getContent());
                $data['file_path'] = $request->file->getClientOriginalName();
            }

            Service::where('id', $request->id)->update($data);

            DB::commit();
            return response()->json('Service updated successfully', 200);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json('Failed to update service: ' . $e->getMessage(), 500);
        }
    }

    public function destroy(Request $request) {
        Service::where('id', $request->id)->delete();
        File::delete(public_path("services/{$request->file_name}"));
        return response()->json('Service deleted successfully', 200);
    }

    public function get_service($id) {
        return Service::where('id', $id)->first();
    }
}
