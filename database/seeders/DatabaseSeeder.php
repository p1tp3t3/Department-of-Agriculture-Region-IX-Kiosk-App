<?php

namespace Database\Seeders;

use App\Models\Announcement;
use App\Models\Employee;
use App\Models\Facility;
use App\Models\FAQ;
use App\Models\Feedback;
use App\Models\Message;
use App\Models\News;
use App\Models\Position;
use App\Models\Service;
use App\Models\URL;
use App\Models\User;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $positions = [
            'Office Clerk',
            'Administrative Officer',
            'Senior Administrative Officer',
            'Records Officer',
            'Information Officer',
            'Technical Assistant',
            'IT Officer',
            'Systems Administrator',
            'Planning Officer',
            'Budget Officer',
            'Finance Officer',
            'Accounting Officer',
            'Human Resource Officer',
            'Procurement Officer',
            'Legal Officer',
            'Project Coordinator',
            'Operations Manager',
            'Department Head',
            'Assistant Department Head',
            'Director',
            'Assistant Director',
        ];
        
        /*
        foreach($positions as $p) {
            Position::create([ 'name' => $p ]);
        }
        User::create([
            'username' => 'xstrian123',
            'email' => 'name123@email.com',
            'password' => 'mypassword123',
        ]);*/
        #Message::factory(20)->create();
        #User::factory(1)->create();
        
        #Facility::factory(25)->create();
        #Employee::factory(40)->create();
        #Service::factory(25)->create();
        #News::factory(20)->create();
        #Announcement::factory(20)->create();
        
        FAQ::factory(20)->create()->each(function($f) {
            $urlCount = random_int(0, 5);
            $a = 0;
            while($a < $urlCount) {
                URL::create([
                    'faq_id' => $f->id,
                    'name'   => fake()->sentence(5),
                    'url'    => fake()->url(),
                ]);
                $a++;
            }
        });
        #Feedback::factory(20)->create();
    }
}
