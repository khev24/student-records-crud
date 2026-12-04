<?php
require_once '../config/db.php';

// Allow DELETE requests only
if ($_SERVER['REQUEST_METHOD'] !== 'DELETE') {
    respond([
        'success' => false,
        'message' => 'Method not allowed. Use DELETE.'
    ], 405);
}

// Get student ID
$input = getJsonInput();
$id = filter_var($input['id'] ?? null, FILTER_VALIDATE_INT);

// Validate ID
if ($id === false || $id === null || $id < 1) {
    respond([
        'success' => false,
        'message' => 'Invalid student ID.'
    ], 400);
}

try {
    $stmt = $pdo->prepare("DELETE FROM students WHERE id = ?");
    $stmt->execute([$id]);

    if ($stmt->rowCount() === 0) {
        respond([
            'success' => false,
            'message' => 'Student not found.'
        ], 404);
    }

    respond([
        'success' => true,
        'message' => 'Student deleted successfully!'
    ]);

} catch (PDOException $e) {
    respond([
        'success' => false,
        'message' => 'Failed to delete student.'
    ], 500);
}
