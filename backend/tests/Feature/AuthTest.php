<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AuthTest extends TestCase
{
	protected function requireMongoOrSkip(): void
	{
		try {
			\DB::connection('mongodb')->getMongoClient()->listDatabases();
		} catch (\Throwable $e) {
			$this->markTestSkipped('MongoDB is not running: '.$e->getMessage());
		}
	}

	public function test_register_then_login_requires_verification(): void
	{
		$this->requireMongoOrSkip();
		// Register
		$res = $this->postJson('/api/v1/auth/register', [
			'name' => 'Test User',
			'email' => 'test@example.com',
			'password' => 'password123',
		]);
		$res->assertCreated()->assertJsonPath('success', true);

		// Attempt login before verify
		$this->postJson('/api/v1/auth/login', [
			'email' => 'test@example.com',
			'password' => 'password123',
		])->assertStatus(422);

		// Manually verify then login ok
		$user = User::where('email', 'test@example.com')->first();
		$user->email_verified_at = now();
		$user->save();

		$login = $this->postJson('/api/v1/auth/login', [
			'email' => 'test@example.com',
			'password' => 'password123',
		])->assertOk();
		$login->assertJsonPath('success', true)
			->assertJsonStructure(['data' => ['token', 'user' => ['id','name','email']]]);
	}

	public function test_me_and_logout(): void
	{
		$this->requireMongoOrSkip();
		$user = User::factory()->create();
		// ensure verified as factory sets verified_at
		$token = $user->issueToken('api')['plainTextToken'];

		$me = $this->withHeader('Authorization', "Bearer {$token}")
			->getJson('/api/v1/auth/me')
			->assertOk();
		$me->assertJsonPath('success', true);

		$this->withHeader('Authorization', "Bearer {$token}")
			->postJson('/api/v1/auth/logout')
			->assertOk();
	}
}


