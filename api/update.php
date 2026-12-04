<?php
// Member 4: Update feature
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST' && $_SERVER['REQUEST_METHOD'] !== 'PUT') {
    respond(['success' => false, 'message' => 'Method not allowed.'], 405);
    exit;
}

$input = getJsonInput();
$id = $input['id'] ?? null;
$name = trim($input['name'] ?? '');
$course = trim($input['course'] ?? '');
$year_level = $input['year_level'] ?? null;

if (!$id || $name === '' || $course === '') {
    respond(['success' => false, 'message' => 'ID, Name and Course are required.'], 400);
    exit;
}
if (!is_numeric($year_level) || $year_level < 1 || $year_level > 6) {
    respond(['success' => false, 'message' => 'Year level must be 1 to 6 only.'], 400);
    exit;
}
$year_level = (int)$year_level;

try {
    $stmt = $pdo->prepare("UPDATE students SET name = ?, course = ?, year_level = ? WHERE id = ?");
    $stmt->execute([$name, $course, $year_level, $id]);
    if ($stmt->rowCount() === 0) {
        respond(['success' => false, 'message' => 'Student not found.'], 404);
        exit;
    }
    respond(['success' => true, 'message' => 'Student updated successfully!'], 200);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Database error: ' . $e->getMessage()], 500);
}