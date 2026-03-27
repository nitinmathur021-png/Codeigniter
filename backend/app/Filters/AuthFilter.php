<?php

namespace App\Filters;

use CodeIgniter\Filters\FilterInterface;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;
use App\Libraries\JWT;

class AuthFilter implements FilterInterface
{
    public function before(RequestInterface $request, $arguments = null)
    {
        $header = $request->getHeaderLine('Authorization');
        
        // Handle OPTIONS request for CORS explicitly if needed here or handle in CORS filter later.
        
        if (!$header) {
            return \Config\Services::response()->setStatusCode(401)->setJSON(['message' => 'Token required']);
        }

        $token = str_replace('Bearer ', '', $header);
        $key = getenv('JWT_SECRET') ?: 'my_super_secret_jwt_key_that_is_at_least_32_characters_long';

        try {
            $decoded = JWT::decode($token, $key);
            
            if (!$decoded) {
                return \Config\Services::response()->setStatusCode(401)->setJSON(['message' => 'Invalid or expired token']);
            }
        } catch (\Exception $e) {
            return \Config\Services::response()->setStatusCode(401)->setJSON(['message' => 'Invalid token']);
        }
    }

    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null)
    {
        // Add CORS Headers to every response
        $response->setHeader('Access-Control-Allow-Origin', '*');
        $response->setHeader('Access-Control-Allow-Headers', 'X-API-KEY, Origin, X-Requested-With, Content-Type, Accept, Access-Control-Request-Method, Authorization');
        $response->setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
        return $response;
    }
}
