<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Storage;
use App\Models\User;

class ProfileController extends Controller
{
    /**
     * Get the authenticated user's profile
     */
    public function show(Request $request)
    {
        $user = $request->user();
        
        return response()->json([
            'data' => $user,
            'message' => 'Profile retrieved successfully'
        ]);
    }

    /**
     * Update the authenticated user's profile
     */
    public function update(Request $request)
    {
        $user = $request->user();
        
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,' . $user->_id . ',_id',
            'title' => 'nullable|string|max:255',
            'phone' => 'nullable|string|max:20',
            'location' => 'nullable|string|max:255',
            'bio' => 'nullable|string|max:1000',
            'linkedin' => 'nullable|url|max:255',
            'github' => 'nullable|url|max:255',
            'website' => 'nullable|url|max:255',
            'skills' => 'nullable|array',
            'skills.*.id' => 'required|string',
            'skills.*.name' => 'required|string|max:255',
            'skills.*.level' => 'required|in:beginner,intermediate,advanced,expert',
            'experiences' => 'nullable|array',
            'experiences.*.id' => 'required|string',
            'experiences.*.title' => 'required|string|max:255',
            'experiences.*.company' => 'required|string|max:255',
            'experiences.*.location' => 'nullable|string|max:255',
            'experiences.*.startDate' => 'required|date',
            'experiences.*.endDate' => 'nullable|date',
            'experiences.*.current' => 'boolean',
            'experiences.*.description' => 'nullable|string|max:1000',
            'education' => 'nullable|array',
            'education.*.id' => 'required|string',
            'education.*.degree' => 'required|string|max:255',
            'education.*.institution' => 'required|string|max:255',
            'education.*.field' => 'nullable|string|max:255',
            'education.*.startDate' => 'required|date',
            'education.*.endDate' => 'nullable|date',
            'education.*.current' => 'boolean',
            'certificates' => 'nullable|array',
            'certificates.*.id' => 'required|string',
            'certificates.*.name' => 'required|string|max:255',
            'certificates.*.issuer' => 'required|string|max:255',
            'certificates.*.issueDate' => 'required|date',
            'certificates.*.expiryDate' => 'nullable|date',
            'certificates.*.credentialId' => 'nullable|string|max:255',
            'certificates.*.url' => 'nullable|url|max:255',
            'projects' => 'nullable|array',
            'projects.*.id' => 'required|string',
            'projects.*.title' => 'required|string|max:255',
            'projects.*.description' => 'required|string|max:1000',
            'projects.*.technologies' => 'nullable|array',
            'projects.*.technologies.*' => 'string|max:255',
            'projects.*.url' => 'nullable|url|max:255',
            'projects.*.githubUrl' => 'nullable|url|max:255',
            'projects.*.image' => 'nullable|string|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            // Update basic profile fields
            $user->update([
                'name' => $request->name,
                'email' => $request->email,
                'title' => $request->title,
                'phone' => $request->phone,
                'location' => $request->location,
                'bio' => $request->bio,
                'linkedin' => $request->linkedin,
                'github' => $request->github,
                'website' => $request->website,
                'skills' => $request->skills ?? [],
                'experiences' => $request->experiences ?? [],
                'education' => $request->education ?? [],
                'certificates' => $request->certificates ?? [],
                'projects' => $request->projects ?? [],
            ]);

            return response()->json([
                'data' => $user,
                'message' => 'Profile updated successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to update profile',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Upload profile photo
     */
    public function uploadPhoto(Request $request)
    {
        $user = $request->user();
        
        $validator = Validator::make($request->all(), [
            'photo' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $file = $request->file('photo');
            $fileName = 'profile_' . $user->_id . '_' . time() . '.' . $file->getClientOriginalExtension();
            
            // Store the file in public disk
            $path = $file->storeAs('profile-photos', $fileName, 'public');
            
            // Generate the correct URL for public access
            $photoUrl = asset('storage/' . $path);
            
            // Update user's profile photo
            $user->update([
                'profilePhoto' => $photoUrl
            ]);

            return response()->json([
                'data' => [
                    'profilePhoto' => $photoUrl
                ],
                'message' => 'Profile photo uploaded successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to upload profile photo',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get user profile by ID (for public viewing)
     */
    public function showPublic($id)
    {
        $user = User::find($id);
        
        if (!$user) {
            return response()->json([
                'message' => 'User not found'
            ], 404);
        }

        // Return only public profile data
        $publicData = [
            '_id' => $user->_id,
            'name' => $user->name,
            'title' => $user->title,
            'location' => $user->location,
            'bio' => $user->bio,
            'linkedin' => $user->linkedin,
            'github' => $user->github,
            'website' => $user->website,
            'profilePhoto' => $user->profilePhoto,
            'skills' => $user->skills ?? [],
            'experiences' => $user->experiences ?? [],
            'education' => $user->education ?? [],
            'certificates' => $user->certificates ?? [],
            'projects' => $user->projects ?? [],
        ];

        return response()->json([
            'data' => $publicData,
            'message' => 'Profile retrieved successfully'
        ]);
    }
}
