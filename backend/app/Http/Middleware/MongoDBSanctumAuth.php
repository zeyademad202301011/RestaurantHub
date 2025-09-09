<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use App\Models\PersonalAccessToken;
use App\Models\User;

class MongoDBSanctumAuth
{
    public function handle(Request $request, Closure $next)
    {
        \Log::info('MongoDBSanctumAuth: Starting', [
            'url' => $request->url(),
            'method' => $request->method()
        ]);
        
        $token = $request->bearerToken();
        
        \Log::info('MongoDBSanctumAuth: Token check', [
            'token_exists' => $token ? 'yes' : 'no',
            'token_length' => $token ? strlen($token) : 0
        ]);
        
        if (!$token) {
            \Log::info('MongoDBSanctumAuth: No token provided');
            return response()->json(['error' => 'No token provided'], 401);
        }

        // Parse the token format: id|plaintext
        if (strpos($token, '|') === false) {
            \Log::info('MongoDBSanctumAuth: Invalid token format');
            return response()->json(['error' => 'Invalid token format'], 401);
        }

        [$id, $plainText] = explode('|', $token, 2);
        
        \Log::info('MongoDBSanctumAuth: Token parsed', [
            'id' => $id,
            'plaintext_length' => strlen($plainText)
        ]);
        
        // Find the token in the database
        $tokenModel = PersonalAccessToken::where('_id', $id)->first();
        if (!$tokenModel) {
            \Log::info('MongoDBSanctumAuth: Token not found in database');
            return response()->json(['error' => 'Token not found'], 401);
        }

        // Verify the token hash
        $hashed = hash('sha256', $plainText);
        if ($tokenModel->token !== $hashed) {
            return response()->json(['error' => 'Invalid token'], 401);
        }

        // Get the user
        $user = User::where('_id', $tokenModel->tokenable_id)->first();
        if (!$user) {
            \Log::info('MongoDBSanctumAuth: User not found');
            return response()->json(['error' => 'User not found'], 401);
        }

        \Log::info('MongoDBSanctumAuth: User found', [
            'user_id' => $user->_id,
            'user_name' => $user->name,
            'user_role' => $user->role
        ]);

        // Set the user on the request using Laravel's Auth facade
        auth()->login($user);
        
        // Also set it on the request for compatibility
        $request->setUserResolver(function () use ($user) {
            return $user;
        });

        \Log::info('MongoDBSanctumAuth: User set on request, proceeding');
        return $next($request);
    }
}


