// ====== State and DOM references ======

/**
 * Input where user types a task.
 */
const taskInput = document.getElementById('taskInput');

/**
 * Button to add a new task.
 */
const addTaskButton = document.getElementById('addTaskButton');

/**
 * UL element that contains all task <li> items.
 */
const taskListElement = document.getElementById('taskList');

/**
 * In‑memory list of tasks.
 * Each task: { id: number, text: string, done: boolean }
 */
let tasks = [];

// ====== Initialization ======

/**
 * Load tasks from localStorage and render once on page load.
 */
function initializeApp() {
  loadTasksFromStorage();
  renderAllTasks();
}

addTaskButton.addEventListener('click', handleAddTaskClick);
taskInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    handleAddTaskClick();
  }
});

initializeApp();

// ====== Storage helpers ======

/**
 * Read tasks from localStorage.
 */
function loadTasksFromStorage() {
  const stored = localStorage.getItem('todos');
  if (stored) {
    tasks = JSON.parse(stored);
  } else {
    tasks = [];
  }
}

/**
 * Save current tasks array to localStorage.
 */
function saveTasksToStorage() {
  localStorage.setItem('todos', JSON.stringify(tasks));
}

// ====== UI rendering ======

/**
 * Render all tasks once (used on startup).
 * Clears list and creates one <li> per task.
 */
function renderAllTasks() {
  taskListElement.innerHTML = '';

  for (const task of tasks) {
    const li = createTaskListItem(task);
    taskListElement.appendChild(li);
  }
}

/**
 * Create a single <li> DOM node for a task.
 */
function createTaskListItem(task) {
  const li = document.createElement('li');
  li.dataset.id = String(task.id);
  li.textContent = task.text;

  if (task.done) {
    li.classList.add('done');
  }

  // Toggle done when clicking on text.
  li.addEventListener('click', (event) => {
    // Don't trigger when clicking the delete button.
    if (event.target.tagName.toLowerCase() === 'button') return;
    toggleTaskDone(task.id);
  });

  const deleteButton = document.createElement('button');
  deleteButton.textContent = 'Delete';
  deleteButton.addEventListener('click', () => {
    deleteTask(task.id);
  });

  li.appendChild(deleteButton);
  return li;
}

/**
 * Add a new task visually without re-rendering the whole list.
 */
function appendTaskToList(task) {
  const li = createTaskListItem(task);
  taskListElement.appendChild(li);
}

/**
 * Update one task's appearance only.
 */
function updateTaskInList(task) {
  const li = taskListElement.querySelector(`li[data-id="${task.id}"]`);
  if (!li) return;

  li.classList.toggle('done', task.done);
}

/**
 * Remove a task's <li> from the DOM.
 */
function removeTaskFromList(taskId) {
  const li = taskListElement.querySelector(`li[data-id="${taskId}"]`);
  if (li) {
    li.remove();
  }
}

// ====== Actions (add / toggle / delete) ======

/**
 * Handle click on "Add" button or Enter key.
 */
function handleAddTaskClick() {
  const text = taskInput.value.trim();
  if (text === '') return;

  const newTask = {
    id: Date.now(),
    text,
    done: false
  };

  tasks.push(newTask);
  saveTasksToStorage();
  appendTaskToList(newTask);

  taskInput.value = '';
}

/**
 * Toggle completed state for a task by id.
 * Only updates that task in DOM instead of full re-render.
 */
function toggleTaskDone(taskId) {
  const index = tasks.findIndex(t => t.id === taskId);
  if (index === -1) return;

  tasks[index].done = !tasks[index].done;
  saveTasksToStorage();
  updateTaskInList(tasks[index]);
}

/**
 * Delete a task by id.
 * Removes it from array, storage, and DOM.
 */
function deleteTask(taskId) {
  tasks = tasks.filter(t => t.id !== taskId);
  saveTasksToStorage();
  removeTaskFromList(taskId);
}
// ====== State and DOM references ======

/**
 * Input where user types a task.
 */
const taskInput = document.getElementById('taskInput');

/**
 * Button to add a new task.
 */
const addTaskButton = document.getElementById('addTaskButton');

/**
 * UL element that contains all task <li> items.
 */
const taskListElement = document.getElementById('taskList');

/**
 * In‑memory list of tasks.
 * Each task: { id: number, text: string, done: boolean }
 */
let tasks = [];

// ====== Initialization ======

/**
 * Load tasks from localStorage and render once on page load.
 */
function initializeApp() {
  loadTasksFromStorage();
  renderAllTasks();
}

addTaskButton.addEventListener('click', handleAddTaskClick);
taskInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    handleAddTaskClick();
  }
});

initializeApp();

// ====== Storage helpers ======

/**
 * Read tasks from localStorage.
 */
function loadTasksFromStorage() {
  const stored = localStorage.getItem('todos');
  if (stored) {
    tasks = JSON.parse(stored);
  } else {
    tasks = [];
  }
}

/**
 * Save current tasks array to localStorage.
 */
function saveTasksToStorage() {
  localStorage.setItem('todos', JSON.stringify(tasks));
}

// ====== UI rendering ======

/**
 * Render all tasks once (used on startup).
 * Clears list and creates one <li> per task.
 */
function renderAllTasks() {
  taskListElement.innerHTML = '';

  for (const task of tasks) {
    const li = createTaskListItem(task);
    taskListElement.appendChild(li);
  }
}

/**
 * Create a single <li> DOM node for a task.
 */
function createTaskListItem(task) {
  const li = document.createElement('li');
  li.dataset.id = String(task.id);
  li.textContent = task.text;

  if (task.done) {
    li.classList.add('done');
  }

  // Toggle done when clicking on text.
  li.addEventListener('click', (event) => {
    // Don't trigger when clicking the delete button.
    if (event.target.tagName.toLowerCase() === 'button') return;
    toggleTaskDone(task.id);
  });

  const deleteButton = document.createElement('button');
  deleteButton.textContent = 'Delete';
  deleteButton.addEventListener('click', () => {
    deleteTask(task.id);
  });

  li.appendChild(deleteButton);
  return li;
}

/**
 * Add a new task visually without re-rendering the whole list.
 */
function appendTaskToList(task) {
  const li = createTaskListItem(task);
  taskListElement.appendChild(li);
}

/**
 * Update one task's appearance only.
 */
function updateTaskInList(task) {
  const li = taskListElement.querySelector(`li[data-id="${task.id}"]`);
  if (!li) return;

  li.classList.toggle('done', task.done);
}

/**
 * Remove a task's <li> from the DOM.
 */
function removeTaskFromList(taskId) {
  const li = taskListElement.querySelector(`li[data-id="${taskId}"]`);
  if (li) {
    li.remove();
  }
}

// ====== Actions (add / toggle / delete) ======

/**
 * Handle click on "Add" button or Enter key.
 */
function handleAddTaskClick() {
  const text = taskInput.value.trim();
  if (text === '') return;

  const newTask = {
    id: Date.now(),
    text,
    done: false
  };

  tasks.push(newTask);
  saveTasksToStorage();
  appendTaskToList(newTask);

  taskInput.value = '';
}

/**
 * Toggle completed state for a task by id.
 * Only updates that task in DOM instead of full re-render.
 */
function toggleTaskDone(taskId) {
  const index = tasks.findIndex(t => t.id === taskId);
  if (index === -1) return;

  tasks[index].done = !tasks[index].done;
  saveTasksToStorage();
  updateTaskInList(tasks[index]);
}

/**
 * Delete a task by id.
 * Removes it from array, storage, and DOM.
 */
function deleteTask(taskId) {
  tasks = tasks.filter(t => t.id !== taskId);
  saveTasksToStorage();
  removeTaskFromList(taskId);
}
