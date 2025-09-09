<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // Add Sanctum middleware for API authentication
        $middleware->alias([
            'auth.sanctum' => \Laravel\Sanctum\Http\Middleware\Authenticate::class,
            'auth.mongodb' => \App\Http\Middleware\MongoDBSanctumAuth::class,
            'admin' => \App\Http\Middleware\AdminMiddleware::class,
            'owner' => \App\Http\Middleware\OwnerMiddleware::class,
            'staff' => \App\Http\Middleware\StaffMiddleware::class,
            'customer' => \App\Http\Middleware\CustomerMiddleware::class,
        ]);
        
        // Temporarily removing rate limiting to get basic functionality working
        // $middleware->api([
        //     \Illuminate\Routing\Middleware\ThrottleRequests::class.':api',
        // ]);
    })
    // Rate limiting will be configured later
    ->withExceptions(function (Exceptions $exceptions): void {
        //
    })->create();
