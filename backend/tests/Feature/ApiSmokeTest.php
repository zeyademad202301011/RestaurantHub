<?php

namespace Tests\Feature;

use Tests\TestCase;

class ApiSmokeTest extends TestCase
{
	public function test_api_root_test_endpoint(): void
	{
		$this->getJson('/api/test')->assertOk()
			->assertJson(['message' => 'API is working!']);
	}

	public function test_api_v1_prefix_test_endpoint(): void
	{
		$this->getJson('/api/v1/test')->assertOk()
			->assertJson(['message' => 'V1 prefix is working!']);
	}
}


