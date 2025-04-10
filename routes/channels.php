<?php

use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('complaint.{user_id}.send', function () {
    return true;
});
Broadcast::channel('complaint.{user_id}.confirm', function () {
    return true;
});
Broadcast::channel('notify.{user_id}', function () {
    return true;
});
Broadcast::channel('call_in.{student_id}', function($student_id) {
    return true;
});
Broadcast::channel('notify.{type}', function($type) {
    return true;
});
Broadcast::channel('appointment.{user_id}.request', function () {
    return true;
});
