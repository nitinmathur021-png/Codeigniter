<?php

namespace App\Controllers\Api;

use App\Models\AuthUserModel;
use App\Models\TeacherModel;
use CodeIgniter\RESTful\ResourceController;

class Data extends ResourceController
{
    public function users()
    {
        $userModel = new AuthUserModel();
        $users = $userModel->select('id, email, first_name, last_name, created_at')->findAll();
        return $this->respond($users);
    }

    public function teachers()
    {
        $teacherModel = new TeacherModel();
        
        // Let's do a join to get more info
        $db = \Config\Database::connect();
        $builder = $db->table('teachers');
        $builder->select('teachers.id as teacher_id, auth_user.id as user_id, auth_user.first_name, auth_user.last_name, teachers.university_name, teachers.gender, teachers.year_joined');
        $builder->join('auth_user', 'auth_user.id = teachers.user_id');
        $query = $builder->get();
        
        return $this->respond($query->getResultArray());
    }
}
