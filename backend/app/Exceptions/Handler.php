<?php

namespace App\Exceptions;

use Illuminate\Foundation\Exceptions\Handler as ExceptionHandler;
use Throwable;

class Handler extends ExceptionHandler
{
    /**
     * The list of the inputs that are never flashed to the session on validation exceptions.
     *
     * @var array<int, string>
     */
    protected $dontFlash = [
        'current_password',
        'password',
        'password_confirmation',
    ];

    /**
     * Register the exception handling callbacks for the application.
     */
    public function register(): void
    {
        $this->reportable(function (Throwable $e) {
            //
        });
    }

    /**
     * Render an exception into an HTTP response.
     */
    public function render($request, Throwable $e)
    {
        if ($request->is('api/*')) {
            $status = 500;
            $code = class_basename($e);
            $message = $e->getMessage();

            if (method_exists($e, 'getStatusCode')) {
                $status = $e->getStatusCode();
            }

            if ($e instanceof \Illuminate\Validation\ValidationException) {
                $status = 422;
                $code = 'ValidationException';
                $message = 'Validation failed';
                return response()->json([
                    'success' => false,
                    'error' => [
                        'code' => $code,
                        'message' => $message,
                        'details' => $e->errors(),
                    ]
                ], $status);
            }

            return response()->json([
                'success' => false,
                'error' => [
                    'code' => $code,
                    'message' => $message,
                ]
            ], $status);
        }

        return parent::render($request, $e);
    }
}
