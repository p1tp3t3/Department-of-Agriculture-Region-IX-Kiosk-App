<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Mail\MessageReplyMail;
use App\Models\Message;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;

class MessageController extends Controller
{
    public function index() {
        $messages = self::get_messages();

        return Inertia::render('admin/message', [
            'message_list' => $messages
        ]);
    }

    public function store(Request $request) {
        Message::create([
            'name' => $request->name,
            'email' => $request->email,
            'message' => $request->message
        ]);

        return response()->json([
            'message' => 'Your Message Has Been Sent Successfully To The Admin'
        ]);
    }
    
    public function reply(Request $request)
    {
        $message = Message::where('id', $request->id);
        $clientMessage = $message->firstOrFail()->message;

        $files = $request->file('file_list', []);

        Mail::to($request->email)->send(
            new MessageReplyMail(
                $request->name,
                $clientMessage,
                $request->reply,
                $files
            )
        );

        $message->update([
            'last_replied_since' => now()
        ]);

        return response()->json([
            'message' => 'Your Reply Has Been Sent Successfully',
            'list' => self::get_messages($request->type)
        ]);
    }

    public function destroy(Request $request) {
        $message = Message::where('id', $request->id);

        $message->delete();
        return response()->json([
            'message' => 'Selected Message Has Been Deleted Successfully',
            'list' => self::get_messages($request->type)
        ]);
    }

    public function destroy_all(Request $request) {
        $message = Message::whereIn('id', $request->ids);

        $message->delete();
        return response()->json([
            'message' => 'Selected Message Has Been Deleted Successfully',
            'list' => self::get_messages($request->type)
        ]);
    }

    public function get_messages($type = 'new') {
        $messages = ($type == null || $type != 'reply') ? Message::whereNull('last_replied_since')
                                                        : Message::whereNotNull('last_replied_since');

        return $messages->latest('created_at')->get()->map(fn($d) => [
            'id' => $d->id,
            'name' => $d->name,
            'email' => $d->email,
            'message' => $d->message,
            'last_reply_since' => $d->last_replied_since != null ? Carbon::parse($d->last_replied_since)->format('M d, Y (h:i A)') : null,
            'created_at' => Carbon::parse($d->created_at)->format('M d, Y (h:i A)'),
        ]);
    }
}
