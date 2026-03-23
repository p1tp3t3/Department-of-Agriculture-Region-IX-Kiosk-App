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
                'category' => 'required|string',
                'question' => 'required|string',
                'answer' => 'required|string',

                'urls' => 'nullable|array',
                'urls.*.label' => 'required|string',
                'urls.*.link' => 'required|url',
            ]);

            $faq = FAQ::create([
                'category' => $request->category,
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
                'message' => $request->all(),
                'list' => self::get_faqs()
            ]);
        }catch(Exception $x) {
            DB::rollBack();
            return response()->json([
                'message' => 'An error occurred. Please try again later.',
                'error' => $x->getMessage()
            ], 500);
        }
    }


    public function update(Request $request) {
        DB::beginTransaction();
        try {
            $request->validate([
                'id' => 'required',
                'question' => 'required|string',
                'category' => 'required|string',
                'answer' => 'required|string',

                'urls' => 'nullable|array',
                'urls.*.label' => 'required|string',
                'urls.*.link' => 'required|url',
            ]);

            $faq = FAQ::where('id', $request->id);
            $faq->update([
                'question' => $request->question,
                'category' => $request->category,
                'answer' => $request->answer,
            ]);
            Url::where('faq_id', $request->id)->delete();
            if ($request->has('urls')) {
                foreach ($request->urls as $item) {
                    Url::insert([
                        'name'   => $item['label'],
                        'url'    => $item['link'],
                        'faq_id' => $faq->first()->id,
                    ]);
                }
            }

            DB::commit();
            return response()->json([
                'message' => 'Selected FAQ Has Been Successfully Updated',
                'list' => self::get_faqs()
            ]);
        }catch(Exception $x) {
            DB::rollBack();
            return response()->json([
                'message' => 'There Was An Error While Updating Selected FAQ',
                'error' => $x->getMessage()
            ], 500);
        }
    }

    public function destroy(Request $request) {
        FAQ::where('id', $request->id)->delete();
        return response()->json([
            'message' => 'Selected Question Has Been Deleted Successfully',
            'list' => self::get_faqs()
        ]);
    }

    public function destroy_all(Request $request) {
        $idList = $request->ids;
        FAQ::whereIn('id', $idList)->delete();
        return response()->json([
            'message' => 'Selected Question/s Has Been Deleted Successfully',
            'list' => self::get_faqs()
        ]);
    }

    public function get_faqs() {
        return FAQ::with('url')->latest('created_at')->get()->map(function($d) {
            return [
                'id' => $d->id,
                'category' => $d->category,
                'category_title_case' => ucwords($d->category),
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
