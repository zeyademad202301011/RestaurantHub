<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Property;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class PropertyTest extends TestCase
{
	protected function requireMongoOrSkip(): void
	{
		try {
			// Attempt a cheap command to see if Mongo is reachable
			\DB::connection('mongodb')->getMongoClient()->listDatabases();
		} catch (\Throwable $e) {
			$this->markTestSkipped('MongoDB is not running: '.$e->getMessage());
		}
	}

	public function test_list_and_show_properties(): void
	{
		$this->requireMongoOrSkip();
		// seed a couple properties
		Property::create([
			'title' => 'A Flat', 'price' => 1000000, 'city' => 'Cairo', 'rooms' => 3, 'baths' => 1, 'area' => 100
		]);
		Property::create([
			'title' => 'B Villa', 'price' => 7000000, 'city' => 'Giza', 'rooms' => 5, 'baths' => 3, 'area' => 350
		]);

		$index = $this->getJson('/api/v1/properties')->assertOk();
		$payload = $index->json('data');
		$this->assertNotEmpty($payload);

		$id = $index->json('data.data.0._id') ?? $index->json('data.0._id');
		$this->getJson("/api/v1/properties/{$id}")->assertOk();
	}

	public function test_create_update_delete_property_with_auth(): void
	{
		$this->requireMongoOrSkip();
		$user = User::factory()->create();
		$token = $user->issueToken('api')['plainTextToken'];

		$create = $this->withHeader('Authorization', "Bearer {$token}")
			->postJson('/api/v1/properties', [
				'title' => 'Nice Apt', 'price' => 1500000, 'city' => 'Cairo', 'rooms' => 2, 'baths' => 1, 'area' => 90
			])
			->assertCreated();
		$id = $create->json('data._id');

		$this->withHeader('Authorization', "Bearer {$token}")
			->putJson("/api/v1/properties/{$id}", ['price' => 1600000])
			->assertOk()
			->assertJsonPath('data.price', 1600000.0);

		$this->withHeader('Authorization', "Bearer {$token}")
			->deleteJson("/api/v1/properties/{$id}")
			->assertOk();
	}

	public function test_batch_file_upload(): void
	{
		$this->requireMongoOrSkip();
		Storage::fake('public');
		$user = User::factory()->create();
		$token = $user->issueToken('api')['plainTextToken'];

		$this->withHeader('Authorization', "Bearer {$token}")
			->post('/api/v1/files/batch', [
				'files' => [
					UploadedFile::fake()->image('one.jpg'),
					UploadedFile::fake()->image('two.png'),
				]
			])
			->assertOk()
			->assertJsonStructure(['data' => ['urls']]);
	}
}


