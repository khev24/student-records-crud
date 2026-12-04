// Member 3: Read feature
let students = [];

async function renderTable(search = document.getElementById("search").value) {
  const tbody = document.querySelector("#student-table tbody");
  tbody.innerHTML = "";

  const result = await apiRequest(
    "read.php?search=" + encodeURIComponent(search.trim())
  );

  students = result.success ? result.data : [];

  if (students.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 4;
    td.textContent = "No records yet";
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  students.forEach((s) => {
    const tr = document.createElement("tr");

    [s.name, s.course, s.year_level].forEach((value) => {
      const td = document.createElement("td");
      td.textContent = value;
      tr.appendChild(td);
    });

    const actions = document.createElement("td");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => startEdit(s.id));

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "delete-btn";
    delBtn.addEventListener("click", () => deleteStudent(s.id));

    actions.append(editBtn, delBtn);
    tr.appendChild(actions);
    tbody.appendChild(tr);
  });
}

document.getElementById("search").addEventListener("input", (e) => {
  renderTable(e.target.value);
});

renderTable();