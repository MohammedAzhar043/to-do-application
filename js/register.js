
const regForm = document.getElementById('registerForm');
const regError = document.getElementById('errorMsg');
const togglePassReg = document.getElementById('togglePassReg');

if (togglePassReg) {
  togglePassReg.addEventListener('click', () => {
    const p = document.getElementById('password');
    p.type = p.type === 'password' ? 'text' : 'password';
    togglePassReg.textContent = p.type === 'password' ? 'Show' : 'Hide';
  });
}

regForm.addEventListener('submit', (e) => {
  e.preventDefault();
  regError.textContent = '';

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;
  const confirm = document.getElementById('confirmPassword').value;

  if (!name || !email || !password) {
    regError.textContent = 'Please fill all fields.';
    return;
  }
  if (!/\S+@\S+\.\S+/.test(email)) {
    regError.textContent = 'Enter a valid email.';
    return;
  }
  if (password.length < 6) {
    regError.textContent = 'Password must be at least 6 characters.';
    return;
  }
  if (password !== confirm) {
    regError.textContent = 'Passwords do not match.';
    return;
  }

  const users = JSON.parse(localStorage.getItem('todo_users') || '[]');
  if (users.find(u => u.email === email)) {
    regError.textContent = 'Email already registered.';
    return;
  }

  // store user 
  users.push({ name, email, password });
  localStorage.setItem('todo_users', JSON.stringify(users));

  // create user tasks container
  const tasks = JSON.parse(localStorage.getItem('todo_tasks') || '{}');
  tasks[email] = [];
  localStorage.setItem('todo_tasks', JSON.stringify(tasks));

  // set session
  localStorage.setItem('todo_logged_in', email);
  window.location.href = 'dashboard.html';
});
