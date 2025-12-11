// login.js - simple login
const loginForm = document.getElementById('loginForm');
const loginError = document.getElementById('errorMsg');
const togglePass = document.getElementById('togglePass');

if (togglePass) {
  togglePass.addEventListener('click', () => {
    const p = document.getElementById('password');
    p.type = p.type === 'password' ? 'text' : 'password';
    togglePass.textContent = p.type === 'password' ? 'Show' : 'Hide';
  });
}

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  loginError.textContent = '';

  const email = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;

  if (!/\S+@\S+\.\S+/.test(email)) {
    loginError.textContent = 'Enter a valid email.';
    return;
  }

  const users = JSON.parse(localStorage.getItem('todo_users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    loginError.textContent = 'Invalid email or password.';
    return;
  }

  localStorage.setItem('todo_logged_in', email);
  window.location.href = 'dashboard.html';
});
