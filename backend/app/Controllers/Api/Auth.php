<?php

namespace App\Controllers\Api;

use App\Models\AuthUserModel;
use App\Models\TeacherModel;
use CodeIgniter\RESTful\ResourceController;
use App\Libraries\JWT;

class Auth extends ResourceController
{
    protected $format = 'json';

    public function register()
    {
        $db = \Config\Database::connect();
        $db->transStart();

        $userModel = new AuthUserModel();
        $teacherModel = new TeacherModel();

        $data = $this->request->getJSON();

        // Validate Input
        if (!isset($data->email) || !isset($data->password) || !isset($data->first_name) || !isset($data->last_name) ||
            !isset($data->university_name) || !isset($data->gender) || !isset($data->year_joined)) {
            return $this->fail('Missing required fields.', 400);
        }

        // Check if email exists
        if ($userModel->where('email', $data->email)->first()) {
            return $this->fail('Email already exists.', 409);
        }

        // Insert Auth User
        $userData = [
            'email' => $data->email,
            'first_name' => $data->first_name,
            'last_name' => $data->last_name,
            'password' => password_hash($data->password, PASSWORD_BCRYPT),
        ];

        $userModel->insert($userData);
        $userId = $userModel->getInsertID();

        // Insert Teacher Data
        $teacherData = [
            'user_id' => $userId,
            'university_name' => $data->university_name,
            'gender' => $data->gender,
            'year_joined' => $data->year_joined
        ];

        $teacherModel->insert($teacherData);

        $db->transComplete();

        if ($db->transStatus() === FALSE) {
            return $this->fail('Registration failed due to database error.', 500);
        }

        // Generate JWT Token
        $key = getenv('JWT_SECRET') ?: 'my_super_secret_jwt_key_that_is_at_least_32_characters_long';
        $payload = [
            'iat' => time(),
            'exp' => time() + 3600, // 1 hour expiration
            'uid' => $userId,
            'email' => $data->email
        ];
        $token = JWT::encode($payload, $key);

        return $this->respondCreated(['message' => 'User registered successfully', 'token' => $token, 'user' => ['id' => $userId, 'email' => $data->email]]);
    }

    public function login()
    {
        $userModel = new AuthUserModel();
        $data = $this->request->getJSON();

        if (!isset($data->email) || !isset($data->password)) {
            return $this->fail('Missing email or password.', 400);
        }

        $user = $userModel->where('email', $data->email)->first();

        if (!$user || !password_verify($data->password, $user['password'])) {
            return $this->failUnauthorized('Invalid login credentials.');
        }

        // Generate JWT Token
        $key = getenv('JWT_SECRET') ?: 'my_super_secret_jwt_key_that_is_at_least_32_characters_long';
        $payload = [
            'iat' => time(),
            'exp' => time() + 3600, // 1 hour expiration
            'uid' => $user['id'],
            'email' => $user['email']
        ];
        $token = JWT::encode($payload, $key);

        unset($user['password']); // don't send password hash back

        return $this->respond(['message' => 'Login successful', 'token' => $token, 'user' => $user]);
    }
}
