<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\OrganizationalChart;
use Carbon\Carbon;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Inertia\Inertia;

class OrganizationalChartController extends Controller
{
    public function index() {
        $orgCharts = self::get_org_chart();

        return Inertia::render('admin/organizational-chart', [
            'org_chart_list' => $orgCharts
        ]);
    }

    public function store(Request $request) {
        DB::beginTransaction();
        try {
            $request->validate([
                'title' => 'required',
                'chart' => 'required'
            ]);
            $chartFileName = "org-chart_" . uniqid() . '.' . $request->file('chart')->getClientOriginalExtension();
            OrganizationalChart::create([
                'name' => $request->title,
                'picture' => $chartFileName
            ]);
            File::put(public_path("images/org-chart/$chartFileName"), $request->file('chart')->getContent());
            DB::commit();
            return response()->json([
                'message' => 'New Organizational Chart Has Been Created Successfully',
                'list' => self::get_org_chart()
            ]);
        }catch(Exception $x) {
            DB::rollBack();
            return response()->json([
                'message' => 'There Was An Error While Creating New Organizational Chart',
                'error' => $x->getMessage()
            ], 500);
        }
    }

    public function update(Request $request) {
        
    }

    public function destroy(Request $request) {
        $chart = OrganizationalChart::where('id', $request->id);
        File::delete(public_path("images/org-chart/{$chart->first()->picture}"));
        $chart->delete();

        return response()->json([
            'message' => 'Selected Organizational Chart Has Been Deleted Successfully',
            'list' => self::get_org_chart()
        ]);
    }

    private function get_org_chart() {
        return OrganizationalChart::latest('created_at')->get()->map(fn($d) => [
            'id' => $d->id,
            'name' => $d->name,
            'picture' => $d->picture,
            'created_at' => Carbon::parse($d->created_at)->format('M d, Y (h:i A)')
        ]);
    }
}
