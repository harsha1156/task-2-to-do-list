// Select the elements we need from the DOM
const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const emptyMessage = document.getElementById('empty-message');
const taskCount = document.getElementById('task-count');

// Create one <li> for a task and add it to the list
const addTask = (text) => {
  const li = document.createElement('li');
  li.className = 'task';

  const label = document.createElement('label');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';

  const span = document.createElement('span');
  span.textContent = text; // textContent keeps typed HTML as plain text

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.className = 'delete-btn';
  deleteButton.textContent = 'Delete';

  label.append(checkbox, span);
  li.append(label, deleteButton);
  list.appendChild(li);
};

// Update the counter and the "no tasks" message
const updateStatus = () => {
  const total = list.children.length;
  const done = list.querySelectorAll('.completed').length;

  emptyMessage.hidden = total > 0;
  taskCount.textContent = total ? `${done} of ${total} completed` : '';
};

// Add a task when the button is clicked or Enter is pressed
form.addEventListener('submit', (event) => {
  event.preventDefault(); // stop the page from reloading

  const text = input.value.trim();
  if (text === '') return; // ignore empty tasks

  addTask(text);
  updateStatus();
  input.value = '';
  input.focus();
});

// Event delegation: one listener handles every task's checkbox
list.addEventListener('change', (event) => {
  const task = event.target.closest('.task');
  task.classList.toggle('completed', event.target.checked);
  updateStatus();
});

// Event delegation: one listener handles every Delete button
list.addEventListener('click', (event) => {
  if (!event.target.classList.contains('delete-btn')) return;

  event.target.closest('.task').remove();
  updateStatus();
});
