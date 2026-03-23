<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Event;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class EventController extends Controller
{
    public function index() {
        return Inertia::render('admin/event', [
            'event_list' => self::get_event()
        ]);
    }

    public function store(Request $request) {
        $request->validate([
            'date_time_start' => 'required',
            'name' => 'required',
            'date_time_end' => 'required',
            'description' => 'required'
        ]);

        Event::create([
            'title' => $request->name,
            'date_time_start' => $request->date_time_start,
            'date_time_end' => $request->date_time_end,
            'content' => $request->description,
        ]);

        return response()->json([
            'message' => 'New Event Has Been Created Successfully',
            'list' => self::get_event($request->month . '-01'),
        ]);
    }

    public function update(Request $request) {
        $request->validate([
            'date_time_start' => 'required',
            'date_time_end' => 'required',
            'description' => 'required'
        ]);

        Event::where('id', $request->id)->update([
            'date_time_start' => $request->date_time_start,
            'date_time_end' => $request->date_time_end,
            'content' => $request->description,
        ]);
        return response()->json([
            'message' => 'Selected Event Has Been Updated Successfully',
            'list' => self::get_event($request->month . '-01'),
        ]);
    }

    public function destroy(Request $request) {
        Event::destroy($request->id);
        return response()->json([
            'message' => 'Selected Event Has Been Deleted Successfully',
            'selected_list' => self::get_event($request->month . '-01'),
            'list' => self::get_event_list($request->date)
        ]);
    }


    public function get_event($month = null) {
        
        $date = $month
            ? Carbon::parse($month)
            : now();

        $monthKey = $date->format('Y-m');

        // Fetch events in the month
        $events = Event::whereBetween('date_time_start', [
                $date->copy()->startOfMonth(),
                $date->copy()->endOfMonth(),
            ])
            ->orderBy('date_time_start', 'asc')
            ->get();

        // Group events by date (Y-m-d)
        $groupedByDate = $events->groupBy(function ($event) {
            return Carbon::parse($event->date_time_start)->format('Y-m-d');
        });

        // Prepare full month structure
        $result = [
            $monthKey => []
        ];

        $current = $date->copy()->startOfMonth();
        $end = $date->copy()->endOfMonth();

        while ($current->lte($end)) {
            $dayKey = $current->format('Y-m-d');

            $result[$monthKey][$dayKey] = $groupedByDate->has($dayKey)
                ? $groupedByDate[$dayKey]->pluck('title')->toArray()
                : [];

            $current->addDay();
        }

        return $result;
    }
    public function get_event_list($date) {
        return Event::where(DB::raw("DATE_FORMAT(date_time_start, '%Y-%m-%d')"), $date)
                    ->latest('date_time_start')
                    ->get()
                    ->map(fn($d) => [
                        'id' => $d->id,
                        'title' => $d->title,
                        'content' => $d->content,
                        'created_at' => $d->date_time_start,
                        'raw_date_time_start' => $d->date_time_start,
                        'raw_date_time_end' => $d->date_time_end,
                        'date_time_start' => Carbon::parse($d->date_time_start)->format('(h:i A)'),
                        'date_time_end' => Carbon::parse($d->date_time_end)->format('M d, Y (h:i A)'),
                    ]);
    }

}
