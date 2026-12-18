<?php
require "db_connect.php";
$id = (int)($_GET["id"] ?? 0);

function clean($value) {
    return htmlspecialchars(trim($value), ENT_QUOTES, "UTF-8");
}

// Save updated values on POST (UPDATE)
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $id     = (int)$_POST["id"];
    $name   = clean($_POST["student_name"]);
    $roll   = clean($_POST["roll_number"]);
    $email  = clean($_POST["email"]);
    $mobile = clean($_POST["mobile"]);
    $course = clean($_POST["course"]);
    $gender = clean($_POST["gender"]);

    $stmt = $conn->prepare(
        "UPDATE admissions SET student_name=?, roll_number=?, email=?, mobile=?, course=?, gender=? WHERE id=?"
    );
    $stmt->bind_param("ssssssi", $name, $roll, $email, $mobile, $course, $gender, $id);
    $stmt->execute();
    $stmt->close();
    $conn->close();
    header("Location: admin_admissions.php?msg=updated");
    exit;
}

// Load existing record
$stmt = $conn->prepare("SELECT * FROM admissions WHERE id=?");
$stmt->bind_param("i", $id);
$stmt->execute();
$row = $stmt->get_result()->fetch_assoc();
$stmt->close();
$conn->close();
if (!$row) die("Record not found.");
?>
<!DOCTYPE html>
<html>
<head>
    <title>Edit Admission</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header>
        <h1 id="heading">Edit Admission Record</h1>
    </header>
    <main class="form-main">
        <form class="form_container" method="POST" style="height:auto;">
            <input type="hidden" name="id" value="<?php echo (int)$row["id"]; ?>">

            <div class="form-row">Name: <input type="text" name="student_name" value="<?php echo htmlspecialchars($row["student_name"]); ?>" required></div>
            <div class="form-row">Roll No: <input type="text" name="roll_number" value="<?php echo htmlspecialchars($row["roll_number"]); ?>" required></div>
            <div class="form-row">Email: <input type="email" name="email" value="<?php echo htmlspecialchars($row["email"]); ?>" required></div>
            <div class="form-row">Mobile: <input type="tel" name="mobile" value="<?php echo htmlspecialchars($row["mobile"]); ?>" required></div>
            <div class="form-row">
                Course:
                <select name="course">
                    <?php
                    foreach (["Computers", "Electrical", "Civil", "Mechanical", "Electronics"] as $c) {
                        $sel = ($row["course"] == $c) ? "selected" : "";
                        echo "<option value='$c' $sel>$c</option>";
                    }
                    ?>
                </select>
            </div>
            <div class="form-row">
                Gender:
                <input type="radio" name="gender" value="Male" <?php if ($row["gender"] == "Male") echo "checked"; ?>> Male
                <input type="radio" name="gender" value="Female" <?php if ($row["gender"] == "Female") echo "checked"; ?>> Female
            </div>
            <input type="submit" value="UPDATE">
            <p><a href="admin_admissions.php">Cancel</a></p>
        </form>
    </main>
</body>
</html>
