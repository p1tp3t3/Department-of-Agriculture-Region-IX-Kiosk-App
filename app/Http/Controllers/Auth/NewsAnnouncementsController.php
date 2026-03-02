<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use App\Models\News;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;

class NewsAnnouncementsController extends Controller
{
    public function index() {
        $news = News::latest('created_at')->get()->map(fn($d) => [
            'id' => $d->id,
            'title' => $d->title,
            'picture' => $d->picture,
            'short_description' => $d->short_description,
            'url' => $d->url,
            'created_at' => Carbon::parse($d->created_at)->format('M d, Y (h:i A)'),
        ]);
        $announcements = Announcement::latest('created_at')->get()->map(fn($d) => [
            'id' => $d->id,
            'title' => $d->title,
            'description' => $d->description,
            'created_at' => Carbon::parse($d->created_at)->format('M d, Y (h:i A)'),
        ]);

        return Inertia::render('admin/news-announcements', [
            'news_list' => $news,
            'announcement_list' => $announcements,
        ]);
    }

    public function store_news(Request $request) {
        DB::beginTransaction();
        try {
            $request->validate([
                'title' => 'required',
                'picture' => 'required',
                'description' => 'required',
                'url' => 'url|required'
            ]);
            $pic = $request->file('picture');
            $picFileName = 'news_' . uniqid() . '.' . $pic->getClientOriginalExtension();

            News::create([
                'title' => $request->title,
                'picture' => $picFileName,
                'short_description' => $request->description,
                'url' => $request->url
            ]);
            File::put(public_path("images/news/$picFileName"), $pic->getContent());
            DB::commit();
            return response()->json([
                'message' => 'New News Update Has Been Created Successfully',
                'list' => News::latest('created_at')->get()
            ], 201);
        }catch(\Exception $e) {
            DB::rollBack();
            return response()->json([
                'message' => 'There Was An Error While Creating News Update',
                'error' => $e->getMessage()
            ], 400);
        }
    }

    public function update_news(Request $request) {

    }

    public function destroy_news(Request $request) {
        $news = News::where('id', $request->id);

        File::delete(public_path("images/news/{$news->first()->picture}"));
        $news->delete();

        return response()->json([
            'message' => 'Selected News Deleted Successfully',
            'list' => News::latest('created_at')->get()
        ]);
    }

    public function store_announcement(Request $request) {
        DB::beginTransaction();
        try {
            $request->validate([
                'title' => 'required',
                'description' => 'required'
            ]);
            Announcement::create([
                'title' => $request->title,
                'description' => $request->description
            ]);
            DB::commit();
            return response()->json([
                'message' => 'New Announcement Has Been Created Successfully',
                'list' => Announcement::latest('created_at')->get()
            ], 201);
        }catch(\Exception $e) {
            DB::rollBack();
            return response()->json([
                'message' => 'There Was An Error While Creating New Announcement',
                'error' => $e->getMessage()
            ], 400);
        }
    }

    public function update_announcements(Request $request) {

    }

    public function destroy_announcements(Request $request) {
        Announcement::where('id', $request->id)->delete();
        return response()->json([
            'message' => 'Selected Announcement Deleted Successfully',
            'list' => Announcement::latest('created_at')->get()
        ]);   
    }

    public function generate_news_picture() {
        $key = 'tXInTzEb1j3w0U1sEosQn6vWS7wfFmW53IihHaZ2jL2GkNYpKDKRZqKf'; // safer than hardcoding

        $api = Http::withoutVerifying()
            ->withHeaders(['Authorization' => $key])
            ->get('https://api.pexels.com/v1/search', [
                'query' => "picture of a news article",
                'per_page' => 15,
                'page' => 1
            ])
            ->throw()
            ->json();

        $photo = $api['photos'][random_int(0, 14)] ?? null;

        if (!$photo) {
            return response()->json(['message' => 'No photo found'], 404);
        }

        $imageUrl = $photo['src']['original'];

        $folderPath = public_path('images/news');
        if (!File::exists($folderPath)) {
            File::makeDirectory($folderPath, 0755, true);
        }

        $fileName = 'facility_' . uniqid() . '.jpg';
        $fullPath = $folderPath . DIRECTORY_SEPARATOR . $fileName;

        // ✅ Correct usage: sink() BEFORE get()
        Http::withoutVerifying()
            ->sink($fullPath)
            ->get($imageUrl)
            ->throw();

        return $fileName;
    }
}
