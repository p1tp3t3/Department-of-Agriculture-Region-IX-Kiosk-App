<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Attachment;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class MessageReplyMail extends Mailable
{
    use Queueable, SerializesModels;

    protected $name, $message, $reply, $files;

    public function __construct($name, $message, $reply, $files = [])
    {
        $this->name = $name;
        $this->message = $message;
        $this->reply = $reply;
        $this->files = $files ?? [];
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Message Reply Mail',
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'reply-client-email',
            with: [
                'name' => $this->name,
                'client_message' => $this->message,
                'reply' => $this->reply,
                'date_time' => now()->format('M d, Y (h:i A)')
            ]
        );
    }

    public function attachments(): array
    {
        if (empty($this->files)) {
            return [];
        }

        return collect($this->files)
            ->filter()
            ->map(function ($file) {
                return Attachment::fromPath($file->getRealPath())
                    ->as($file->getClientOriginalName())
                    ->withMime($file->getMimeType());
            })
            ->toArray();
    }
}