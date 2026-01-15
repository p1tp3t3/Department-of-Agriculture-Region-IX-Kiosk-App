<?php

namespace Database\Seeders;

use App\Models\Position;
use App\Models\User;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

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
        foreach($positions as $p) {
            Position::create([ 'name' => $p ]);
        }
        #User::factory(1)->create();

    }
}
