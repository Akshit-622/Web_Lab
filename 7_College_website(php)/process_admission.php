<?php
require "db_connect.php";

$errors = [];
$saved = false;

// Sanitize input to prevent basic XSS
function clean($value) {
    return htmlspecialchars(trim($value), ENT_QUOTES, "UTF-8");
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name   = clean($_POST["student_name"] ?? "");
    $roll   = clean($_POST["roll_number"] ?? "");
    $email  = clean($_POST["email"] ?? "");
    $mobile = clean($_POST["mobile"] ?? "");
    $course = clean($_POST["course"] ?? "");
    $gender = clean($_POST["gender"] ?? "");

    // Server-side validation
    if ($name == "")  $errors[] = "Name is required.";
    if ($roll == "")  $errors[] = "Roll Number is required.";
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = "Invalid email address.";
    if (!ctype_digit($mobile) || strlen($mobile) != 10) $errors[] = "Mobile must be 10 digits.";
    if ($course == "") $errors[] = "Please select a course.";
    if ($gender == "") $errors[] = "Please select gender.";

    // Insert into MySQL using a prepared statement (CREATE)
    if (empty($errors)) {
        $stmt = $conn->prepare(
            "INSERT INTO admissions (student_name, roll_number, email, mobile, course, gender) VALUES (?, ?, ?, ?, ?, ?)"
        );
        $stmt->bind_param("ssssss", $name, $roll, $email, $mobile, $course, $gender);
        $saved = $stmt->execute();
        $stmt->close();
    }
}
$conn->close();
?>
<!DOCTYPE html>
<html>
<head>
    <title>Admission Status</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header>
        <h1 id="heading">GCET Jammu - Admission Status</h1>
    </header>
    <nav>
        <a href="home.html">Home</a>
        <a href="form.html">Admission Form</a>
        <a href="admin_admissions.php">Admin</a>
    </nav>
    <main>
        <div class="content" style="height:auto;">
            <?php if ($saved): ?>
                <h2 style="color:green;">Admission Submitted Successfully!</h2>
                <p><b>Name:</b> <?php echo $name; ?></p>
                <p><b>Roll No:</b> <?php echo $roll; ?></p>
                <p><b>Email:</b> <?php echo $email; ?></p>
                <p><b>Mobile:</b> <?php echo $mobile; ?></p>
                <p><b>Course:</b> <?php echo $course; ?></p>
                <p><b>Gender:</b> <?php echo $gender; ?></p>
            <?php else: ?>
                <h2 style="color:red;">Please Fix These Errors:</h2>
                <?php foreach ($errors as $e) echo "<p style='color:red;'>$e</p>"; ?>
            <?php endif; ?>
            <p><a href="form.html">Back to Form</a> | <a href="admin_admissions.php">View All Admissions</a></p>
        </div>
    </main>
</body>
</html>
