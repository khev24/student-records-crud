
// Member 5: Delete feature

async function deleteStudent(id) {

    // Ask for confirmation before deleting
    const confirmDelete = confirm("Are you sure you want to delete this student?");

    if (!confirmDelete) {
        return;
    }

    try {
        // Send DELETE request to PHP
        const result = await apiRequest("delete.php", "DELETE", {
            id: id
        });

        if (result.success) {
            alert("Student deleted successfully!");

            // Refresh the student table
            if (typeof renderTable === "function") {
                renderTable();
            }
        } else {
            alert(result.message);
        }

    } catch (error) {
        console.error("Delete error:", error);
        alert("Something went wrong while deleting the student.");
    }
}
