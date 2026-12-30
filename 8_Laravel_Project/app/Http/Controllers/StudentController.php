<?php

namespace App\Http\Controllers;

class StudentController extends Controller
{
    public function index()
    {
        $name = 'XYZ';
        return view('student', compact('name'));
    }
}
