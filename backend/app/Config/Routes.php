<?php

use CodeIgniter\Router\RouteCollection;

/**
 * @var RouteCollection $routes
 */
$routes->get('/', 'Home::index');

/* API Routes */
$routes->group('api', function($routes) {
    // Handle OPTIONS for CORS explicitly or rely on global filter (we will add OPTIONS for all)
    $routes->options('(:any)', 'Home::index');
    
    // Auth
    $routes->post('register', 'Api\Auth::register');
    $routes->post('login', 'Api\Auth::login');
    
    // Protected Data Routes
    $routes->get('users', 'Api\Data::users', ['filter' => 'authFilter']);
    $routes->get('teachers', 'Api\Data::teachers', ['filter' => 'authFilter']);
});
