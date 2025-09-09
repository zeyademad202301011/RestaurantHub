<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Favorite;
use Illuminate\Http\Request;

class FavoriteController extends Controller
{
    public function index(Request $r)
    {
        try {
            // Check if user is authenticated
            if (!$r->user()) {
                return response()->json([
                    'error' => 'User not authenticated',
                    'message' => 'Please log in to access favorites'
                ], 401);
            }

            $uid = (string)$r->user()->_id;
            \Log::info('Fetching favorites for user: ' . $uid);
            
            // Get favorites with job data
            $favorites = Favorite::with('job')->where('user_id', $uid)->get();
            
            \Log::info('Found ' . $favorites->count() . ' favorites for user: ' . $uid);
            
            return response()->json(['data' => $favorites]);
        } catch (\Exception $e) {
            \Log::error('Error in favorites index: ' . $e->getMessage());
            \Log::error('Stack trace: ' . $e->getTraceAsString());
            return response()->json([
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ], 500);
        }
    }

    public function store(Request $r)
    {
        try {
            $data = $r->validate(['job_id'=>'required|string']);
            $uid = (string)$r->user()->_id;
            $fav = Favorite::firstOrCreate(['user_id'=>$uid, 'job_id'=>$data['job_id']], ['created_at'=>now()]);
            return response()->json(['data' => $fav], 201);
        } catch (\Exception $e) {
            return response()->json([
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ], 500);
        }
    }

    public function destroy(Request $r, string $id)
    {
        $uid = (string)$r->user()->_id;
        
        // Try to find by favorite ID first, then by job_id
        $fav = Favorite::where('_id', $id)->first();
        if (!$fav) {
            // If not found by favorite ID, try to find by job_id
            $fav = Favorite::where('user_id', $uid)->where('job_id', $id)->first();
        }
        
        if (!$fav) {
            return response()->json(['success'=>false,'error'=>['code'=>'NOT_FOUND','message'=>'Favorite not found']], 404);
        }
        
        if ($fav->user_id !== $uid) {
            return response()->json(['success'=>false,'error'=>['code'=>'FORBIDDEN','message'=>'Not owner']], 403);
        }
        
        $fav->delete();
        return response()->json(['message' => 'Favorite removed successfully']);
    }
}
