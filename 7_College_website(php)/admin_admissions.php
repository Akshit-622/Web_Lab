<?php
require "db_connect.php";
$result = $conn->query("SELECT * FROM admissions ORDER BY id DESC");
$msg = $_GET["msg"] ?? "";
?>
<!DOCTYPE html>
<html>
<head>
    <title>Admin - Admissions</title>
    <link rel="stylesheet" href="style.css">
    <style>
        table { width: 100%; border-collapse: collapse; margin-top: 15px; background: white; }
        th, td { border: 1px solid #ccc; padding: 10px; text-align: left; }
        th { background: #1565c0; color: white; }
    </style>
</head>
<body>
    <header>
        <h1 id="heading">GCET Jammu - Admin Admissions</h1>
    </header>
    <nav>
        <a href="home.html">Home</a>
        <a href="faculty.html">Faculty</a>
        <a href="gallery.html">Photo Gallery</a>
        <a href="form.html">Student Admission</a>
        <a href="admin_admissions.php">Admin</a>
    </nav>
    <main>
        <h2>All Admission Records</h2>
        <?php if ($msg == "updated") echo "<p style='color:green; margin:10px 0;'><b>Record updated!</b></p>"; ?>
        <?php if ($msg == "deleted") echo "<p style='color:green; margin:10px 0;'><b>Record deleted!</b></p>"; ?>

        <table>
            <tr>
                <th>ID</th><th>Name</th><th>Roll No</th><th>Email</th>
                <th>Mobile</th><th>Course</th><th>Gender</th><th>Action</th>
            </tr>
            <?php while ($row = $result->fetch_assoc()): ?>
            <tr>
                <td><?php echo (int)$row["id"]; ?></td>
                <td><?php echo htmlspecialchars($row["student_name"]); ?></td>
                <td><?php echo htmlspecialchars($row["roll_number"]); ?></td>
                <td><?php echo htmlspecialchars($row["email"]); ?></td>
                <td><?php echo htmlspecialchars($row["mobile"]); ?></td>
                <td><?php echo htmlspecialchars($row["course"]); ?></td>
                <td><?php echo htmlspecialchars($row["gender"]); ?></td>
                <td>
                    <a href="edit_admission.php?id=<?php echo (int)$row["id"]; ?>">Edit</a> |
                    <a href="delete_admission.php?id=<?php echo (int)$row["id"]; ?>"
                       onclick="return confirm('Are you sure you want to delete this record?');">Delete</a>
                </td>
            </tr>
            <?php endwhile; ?>
        </table>
    </main>
</body>
</html>
<?php $conn->close(); ?>
