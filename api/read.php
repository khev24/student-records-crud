
<?php
// Member 3: Read feature
require_once '../config/db.php';

// Allow GET requests only
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    respond([
        'success' => false,
        'message' => 'Method not allowed'
    ], 405);
}

try {
    // Get the search keyword
    $search = trim($_GET['search'] ?? '');

    if ($search !== '') {
        // Search by name or course
        $stmt = $pdo->prepare(
            "SELECT * FROM students
             WHERE name LIKE ? OR course LIKE ?
             ORDER BY name ASC"
        );

        $keyword = "%$search%";
        $stmt->execute([$keyword, $keyword]);

    } else {
        // Get all students
        $stmt = $pdo->prepare(
            "SELECT * FROM students
             ORDER BY name ASC"
        );

        $stmt->execute();
    }

    // Get matching student records
    $students = $stmt->fetchAll();

    respond([
        'success' => true,
        'data' => $students
    ]);

} catch (PDOException $e) {
    respond([
        'success' => false,
        'message' => 'Database error'
    ], 500);
}
