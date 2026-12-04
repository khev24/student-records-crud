<?php
// Prepared statement gamit para safe sa SQL injection at sa O'Brien
// Validation: name at course required, year_level 1-6 langs
// Member 2: Create feature
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['success' => false, 'message' => 'Method not allowed. Use POST.'], 405);
    exit;
}

$input = getJsonInput();
$name = trim($input['name'] ?? '');
$course = trim($input['course'] ?? '');
$year_level = $input['year_level'] ?? null;

if ($name === '' || $course === '') {
    respond(['success' => false, 'message' => 'Name and course are required.'], 400);
    exit;
}

if (!is_numeric($year_level) || $year_level < 1 || $year_level > 6) {
    respond(['success' => false, 'message' => 'Year level must be 1 to 6 only.'], 400);
    exit;
}
$year_level = (int)$year_level;

try {
    $stmt = $pdo->prepare("INSERT INTO students (name, course, year_level) VALUES (?, ?, ?)");
    $stmt->execute([$name, $course, $year_level]);
    $id = $pdo->lastInsertId();

    respond([
        'success' => true,
        'message' => 'Student added successfully!',
        'id' => $id
    ], 201);

} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Database error: ' . $e->getMessage()], 500);
}