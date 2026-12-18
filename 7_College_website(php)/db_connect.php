<?php
// XAMPP default MySQL settings (do not push real passwords to GitHub)
$conn = new mysqli("localhost", "root", "", "college_db");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
