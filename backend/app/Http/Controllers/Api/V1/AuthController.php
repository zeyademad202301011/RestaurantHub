<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $data = $request->validate([
            'name'     => 'required|string|max:100',
            'email'    => 'required|email|unique:users,email',
            'password' => 'required|string|min:8',
            'role'     => 'required|string|in:customer,staff,owner,admin',
        ]);

        // Check if user already exists
        $existingUser = User::where('email', $data['email'])->first();
        if ($existingUser) {
            return response()->json([
                'error' => 'User with this email already exists'
            ], 422);
        }

        $user = new User();
        $user->name = $data['name'];
        $user->email = $data['email'];
        $user->password = Hash::make($data['password']);
        $user->role = $data['role']; // Use role from request
        
        // Force MongoDB connection
        $user->setConnection('mongodb');
        $user->save();

        try {
            $issued = $user->issueToken('api');
            $token = $issued['plainTextToken'];
        } catch (\Exception $e) {
            \Log::error('Token creation failed: ' . $e->getMessage());
            return response()->json([
                'error' => 'Token creation failed: ' . $e->getMessage()
            ], 500);
        }

        return response()->json([
            'user'=>[
                '_id'=>(string)$user->_id,
                'name'=>$user->name,
                'email'=>$user->email,
                'role'=>$user->role,
            ],
            'token'=>$token,
        ], 201);
    }

    public function login(Request $request)
    {
        $data = $request->validate([
            'email'=>'required|email',
            'password'=>'required|string'
        ]);

        $user = User::where('email',$data['email'])->first();
        if (!$user || !Hash::check($data['password'],$user->password)) {
            return response()->json([
                'success'=>false,
                'error'=>['code'=>'INVALID_CREDENTIALS','message'=>'Email or password is incorrect']
            ], 401);
        }

        try {
            $issued = $user->issueToken('api');
            $token = $issued['plainTextToken'];
        } catch (\Exception $e) {
            \Log::error('Token creation failed: ' . $e->getMessage());
            return response()->json([
                'error' => 'Token creation failed: ' . $e->getMessage()
            ], 500);
        }

        return response()->json([
            'user'=>[
                '_id'=>(string)$user->_id,
                'name'=>$user->name,
                'email'=>$user->email,
                'role'=>$user->role,
            ],
            'token'=>$token,
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()?->delete();
        return response()->json(['success'=>true]);
    }

    public function me(Request $request)
    {
        $user = $request->user();
        return response()->json([
            'data' => [
                '_id' => (string)$user->_id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'created_at' => $user->created_at,
                'updated_at' => $user->updated_at,
            ]
        ]);
    }

    /**
     * Debug method to test token validation
     */
    public function debugToken(Request $request)
    {
        $token = $request->bearerToken();
        if (!$token) {
            return response()->json(['error' => 'No token provided'], 401);
        }

        // Parse the token format: id|plaintext
        if (strpos($token, '|') === false) {
            return response()->json(['error' => 'Invalid token format'], 401);
        }

        [$id, $plainText] = explode('|', $token, 2);
        
        // Find the token in the database
        $tokenModel = \App\Models\PersonalAccessToken::where('_id', $id)->first();
        if (!$tokenModel) {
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
            return response()->json(['error' => 'User not found'], 401);
        }

        return response()->json([
            'success' => true,
            'user' => [
                '_id' => (string)$user->_id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
            ],
            'token_info' => [
                'id' => $id,
                'name' => $tokenModel->name,
                'abilities' => $tokenModel->abilities,
            ]
        ]);
    }
}
