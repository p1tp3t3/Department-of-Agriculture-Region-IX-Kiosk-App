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
        $services = Service::with('facility')->latest('created_at')->get()->map(fn($d) => [ 'id' => $d->id, 'name' => $d->name, 'department' => $d->facility->name, 'department_id' => $d->facility->id, 'description' => $d->description, 'pdf_file' => $d->pdf_file ]);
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
                'file' => 'required', // 10MB
            ]);

            if (!$request->hasFile('file')) {
                return response()->json(['message' => 'No file uploaded.'], 422);
            }

            $pdf = $request->file('file');

            if (!$pdf->isValid()) {
                return response()->json(['message' => 'Uploaded file is not valid.'], 422);
            }

            $filename = 'service_' . uniqid() . '.' . $pdf->getClientOriginalExtension();

            // make sure folder exists
            $dir = public_path('services');
            if (!File::exists($dir)) {
                File::makeDirectory($dir, 0755, true);
            }

            File::put($dir . DIRECTORY_SEPARATOR . $filename, $pdf->getContent());

            $data = [
                'name' => $request->name,
                'facility_id' => $request->department,
                'description' => $request->description,
                'pdf_file' => $filename,
                'transaction_type' => json_encode($request->transaction_type),
                'requirements' => json_encode($request->requirements)
            ];

            Service::create($data);

            DB::commit();

            return response()->json([
                'message' => 'Service created successfully',
                'list' => Service::with('facility')
                    ->latest('created_at')
                    ->get()
                    ->map(fn ($d) => [
                        'id' => $d->id,
                        'name' => $d->name,
                        'department' => $d->facility->name,
                        'description' => $d->description,
                        'pdf_file' => $d->pdf_file,
                        'department_id' => $d->facility->id,
                    ]),
            ], 201);

        } catch (\Throwable $e) {
            DB::rollBack();
            return response()->json([
                'message' => 'Failed to create service',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    public function update(Request $request) {
        DB::beginTransaction();
        try {
            $request->validate([
                'name' => 'required',
                'id' => 'required|numeric|exists:services,id',
                'description' => 'required|string',
            ]);
            $data = [
                'name' => $request->name,
                'facility_id' => $request->department,
                'description' => $request->description,
            ];
            $service = Service::where('id', $request->id);

            if ($request->hasFile('file')) {
                $pdf = $request->file('file');
                $oldFile = $service->first()->pdf_file;
                $fileName = 'service_' . uniqid() . '.' . $pdf->getClientOriginalExtension();

                File::delete(public_path("services/$oldFile"));
                File::put(public_path("services/$fileName"), $request->file->getContent());
                $data = array_merge($data, [
                    'pdf_file' => $fileName
                ]);
            }

            $service->update($data);

            DB::commit();
            return response()->json([
                'message' => 'Selected Service Has Been Updated Successfully',
                'list' => Service::with('facility')->latest('created_at')->get()->map(fn($d) => [ 'id' => $d->id, 'name' => $d->name, 'department' => $d->facility->name, 'department_id' => $d->facility->id, 'description' => $d->description, 'pdf_file' => $d->pdf_file ])
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'message' => 'Failed to update service: ' . $e->getMessage()
            ], 500);
        }
    }

    public function destroy(Request $request) {
        $service = Service::where('id', $request->id);
        
        File::delete(public_path("services/{$service->first()->pdf_file}"));
        $service->delete();
        return response()->json([
            'message' => 'Service deleted successfully',
            'list' => Service::with('facility')->latest('created_at')->get()->map(fn($d) => [ 'id' => $d->id, 'name' => $d->name, 'department' => $d->facility->name, 'description' => $d->description, 'pdf_file' => $d->pdf_file ])
        ], 200);
    }

    public function destroy_all(Request $request) {
        $idList = $request->ids;
        $service = Service::whereIn('id', $idList);
        
        foreach($service->get()->toArray() as $s)
            File::delete(public_path("services/{$s['pdf_file']}"));
        $service->delete();
        return response()->json([
            'message' => 'Selected Service/s deleted successfully',
            'list' => Service::with('facility')->latest('created_at')->get()->map(fn($d) => [ 'id' => $d->id, 'name' => $d->name, 'department' => $d->facility->name, 'description' => $d->description, 'pdf_file' => $d->pdf_file ])
        ], 200);
    }

    public function get_service($id) {
        return Service::where('id', $id)->first();
    }
}
