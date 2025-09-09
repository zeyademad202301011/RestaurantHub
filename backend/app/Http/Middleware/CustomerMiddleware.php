<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class CustomerMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        \Log::info('CustomerMiddleware: Starting', [
            'url' => $request->url(),
            'method' => $request->method()
        ]);
        
        $user = $request->user();
        
        \Log::info('CustomerMiddleware: User check', [
            'user_exists' => $user ? 'yes' : 'no',
            'user_role' => $user ? $user->role : null
        ]);
        
        if (!$user) {
            \Log::info('CustomerMiddleware: No user found, returning 401');
            return response()->json(['message' => 'Unauthorized'], 401);
        }
        
        if (!$user->isCustomer()) {
            \Log::info('CustomerMiddleware: User is not customer, returning 403');
            return response()->json(['message' => 'Access denied. Customer privileges required.'], 403);
        }

        \Log::info('CustomerMiddleware: User is customer, proceeding');
        return $next($request);
    }
}

