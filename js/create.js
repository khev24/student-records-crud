// CCS112 - Member 2 - Create - FINAL FIX v4

document.addEventListener('DOMContentLoaded', () => {
    const addBtn = [...document.querySelectorAll('button')]
      .find(b => b.textContent.includes('Add'));
    const form = addBtn ? addBtn.closest('form') : document.querySelector('form');
    if (!form) return;
  
    const msgBox = document.getElementById('form-message')
                || document.getElementById('message');
  
    function showMessage(text, isError = false) {
      if (msgBox) {
        msgBox.textContent = text;
        msgBox.style.color = isError ? '#DC2626' : '#065F46';
      } else {
        alert(text);
      }
    }
  
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (form.dataset.editId) return;
  
      // Kunin lang yung nakikitang inputs, i-skip yung hidden na pang-editId
      const inputs = [...form.querySelectorAll('input')]
        .filter(i => i.type !== 'hidden');
  
      const name = inputs[0] ? inputs[0].value.trim() : '';
      const course = inputs[1] ? inputs[1].value.trim() : '';
      const year_level = inputs[2] ? inputs[2].value.trim() : '';
  
      console.log('Create values:', { name, course, year_level });
      console.log('All inputs in form:', inputs.map(i => i.type + ':' + i.value));
  
      if (!name || !course || !year_level) {
        showMessage('Please fill in Name, Course, and Year Level.', true);
        return;
      }
  
      const year = parseInt(year_level, 10);
      if (isNaN(year) || year < 1 || year > 6) {
        showMessage('Year level must be 1 to 6 only.', true);
        return;
      }
  
      try {
        const res = await apiRequest('create.php', 'POST', {
          name,
          course,
          year_level: year
        });
  
        if (res.success) {
            showMessage('Student added successfully! Name: ' + name);
          form.reset();
          if (typeof window.loadStudents === 'function') {
            window.loadStudents();
          } else {
            window.dispatchEvent(new Event('students-updated'));
          }
        } else {
          showMessage(res.message || 'Failed to add student.', true);
        }
      } catch (err) {
        showMessage('Error: ' + err.message, true);
      }
    });
  });