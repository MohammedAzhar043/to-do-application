

const logged = localStorage.getItem('todo_logged_in');
if (!logged) {
  window.location.href = 'login.html';
} else {
  const users = JSON.parse(localStorage.getItem('todo_users') || '[]');
  const me = users.find(u => u.email === logged);
  const welcomeEl = document.getElementById('welcome');
  if (welcomeEl) welcomeEl.textContent = me ? `Welcome, ${me.name}` : 'Your To-Do List';
}

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const logoutBtn = document.getElementById('logoutBtn');

let editingIndex = -1;

// Load tasks for current logged user
function loadTasks() {
  const all = JSON.parse(localStorage.getItem('todo_tasks') || '{}');
  return all[logged] || [];
}

// Save tasks for current logged user
function saveTasks(arr) {
  const all = JSON.parse(localStorage.getItem('todo_tasks') || '{}');
  all[logged] = arr;
  localStorage.setItem('todo_tasks', JSON.stringify(all));
}

// Render tasks UI
function render() {
  const tasks = loadTasks();
  taskList.innerHTML = '';

  if (tasks.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'muted';
    empty.textContent = 'No tasks yet — add your first task.';
    taskList.appendChild(empty);
    return;
  }

  tasks.forEach((t, i) => {
    const li = document.createElement('li');
    li.className = 'task-item' + (t.done ? ' done' : '');

    // left area — title only
    const left = document.createElement('div');
    left.className = 'task-left';

    const title = document.createElement('div');
    title.className = 'task-title';
    title.textContent = t.text;

    left.appendChild(title);

    // actions
    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      startEdit(i);
    });

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      deleteTask(i);
    });

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);

    // toggle done when clicking item (not when clicking buttons)
    li.addEventListener('click', (e) => {
      if (e.target.tagName.toLowerCase() === 'button') return;
      toggleDone(i);
    });

    li.appendChild(left);
    li.appendChild(actions);
    taskList.appendChild(li);
  });
}

// Add new task or save edited task
function addTask() {
  const text = taskInput.value.trim();
  if (!text) {
    alert('Please enter a task.');
    return;
  }
  const tasks = loadTasks();

  if (editingIndex >= 0) {
    tasks[editingIndex].text = text;
    editingIndex = -1;
    addBtn.textContent = 'Add';
  } else {
    tasks.unshift({ text, done: false });
  }

  saveTasks(tasks);
  taskInput.value = '';
  render();
}

// Toggle task done/undone
function toggleDone(i) {
  const tasks = loadTasks();
  if (!tasks[i]) return;

  tasks[i].done = !tasks[i].done;
  saveTasks(tasks);
  render();
}

// Start editing task
function startEdit(i) {
  const tasks = loadTasks();
  taskInput.value = tasks[i].text;
  editingIndex = i;
  addBtn.textContent = 'Save';
  taskInput.focus();
}

// Delete a task
function deleteTask(i) {
  if (!confirm('Delete this task?')) return;

  const tasks = loadTasks();
  tasks.splice(i, 1);
  saveTasks(tasks);
  render();
}

// Add listeners
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

// Logout
if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('todo_logged_in');
    window.location.href = 'login.html';
  });
}

// First render
render();
