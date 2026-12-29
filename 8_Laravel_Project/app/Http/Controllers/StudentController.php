<?php

namespace App\Http\Controllers;

class StudentController extends Controller
{
    public function index()
    {
        $name = 'Rahul Sharma';
        return view('student', compact('name'));
    }
}
