// Member 4 - Update
// Kapag pinindot yung Edit, i-fill yung form at gawing Update mode

document.addEventListener('DOMContentLoaded', () => {
    const addBtn = [...document.querySelectorAll('button')].find(b => b.textContent.includes('Add'));
    const form = addBtn ? addBtn.closest('form') : document.querySelector('form');
    if (!form) return;
  
    // Kapag pinindot yung Edit sa table
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn || !btn.textContent.includes('Edit')) return;
      const row = btn.closest('tr');
      if (!row) return;
      const cells = row.querySelectorAll('td');
      const inputs = [...form.querySelectorAll('input')].filter(i => i.type !== 'hidden');
      if (inputs[0]) inputs[0].value = cells[0]?.textContent.trim() || '';
      if (inputs[1]) inputs[1].value = cells[1]?.textContent.trim() || '';
      if (inputs[2]) inputs[2].value = cells[2]?.textContent.trim() || '';
      form.dataset.editId = btn.dataset.id || row.dataset.id || '';
      if (addBtn) addBtn.textContent = 'Update Student';
    });
  
    form.addEventListener('submit', async (e) => {
      const editId = form.dataset.editId;
      if (!editId) return; // Kapag walang editId, si create.js na bahala
      e.preventDefault();
      const inputs = [...form.querySelectorAll('input')].filter(i => i.type !== 'hidden');
      const name = inputs[0]?.value.trim() || '';
      const course = inputs[1]?.value.trim() || '';
      const year_level = parseInt(inputs[2]?.value.trim() || '', 10);
      if (!name || !course || isNaN(year_level) || year_level < 1 || year_level > 6) {
        alert('Please fill in Name, Course, and Year 1-6.');
        return;
      }
      try {
        const res = await apiRequest('update.php', 'POST', { id: editId, name, course, year_level });
        if (res.success) {
        alert('Student updated successfully! Name: ' + name);
          delete form.dataset.editId;
          if (addBtn) addBtn.textContent = 'Add Student';
          form.reset();
          if (typeof window.loadStudents === 'function') window.loadStudents();
          else window.dispatchEvent(new Event('students-updated'));
        } else {
          alert(res.message || 'Failed to update.');
        }
      } catch (err) {
        alert('Error: ' + err.message);
      }
    });
  });