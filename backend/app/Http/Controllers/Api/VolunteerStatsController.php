<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Volunteer;

class VolunteerStatsController extends Controller
{
    public function show()
    {
        return response()->json([
            'total' => Volunteer::count(),
            'active' => Volunteer::where('status', 'active')->count(),
            'inactive' => Volunteer::where('status', 'inactive')->count(),
        ]);
    }
}

