<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Attachment;
use App\Models\FAQ;
use App\Models\URL;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Inertia\Inertia;

class FaqController extends Controller
{
    public function index() {
        $faqs = self::get_faqs();
        return Inertia::render('admin/faq', [ 'faq_list' => $faqs ]);
    }

    public function get_file($file) {
        $decryptedFile = Crypt::decrypt($file);

        $filePath = storage_path("public/faq-docs/$decryptedFile");

        return response()->file($filePath);
    }


    public function store(Request $request)
    {
        DB::beginTransaction();
        try {
            $request->validate([
                'question' => 'required|string',
                'answer' => 'required|string',

                'urls' => 'nullable|array',
                'urls.*.label' => 'required|string',
                'urls.*.link' => 'required|url',
            ]);

            $faq = FAQ::create([
                'question' => $request->question,
                'answer' => $request->answer,
            ]);

            if ($request->has('urls')) {
                foreach ($request->urls as $item) {
                    Url::insert([
                        'name'   => $item['label'],
                        'url'    => $item['link'],
                        'faq_id' => $faq->id,
                    ]);
                }
            }

            DB::commit();
            return response()->json([
                'message' => $request->all()
            ]);
        }catch(Exception $x) {
            DB::rollBack();
            return response()->json('An error occurred. Please try again later.', 500);
        }
    }


    public function update(Request $request) { }

    public function destroy(Request $request) { }

    public function get_faqs() {
        return FAQ::with('url')->latest('created_at')->get()->map(function($d) {
            return [
                'id' => $d->id,
                'question' => $d->question,
                'answer' => $d->answer,
                'created_at' => $d->created_at->format('F d, Y (h:i A)'),
                'url' => $d->url->map(function($u) {
                    return [
                        'name' => $u->name,
                        'url' => $u->url
                    ];
                })
            ];
        });
    }
}
