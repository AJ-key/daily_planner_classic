const addBtn = document.getElementById('add-task');
const taskList = document.getElementById('task-list');

addBtn.addEventListener('click', () => {
  const title = document.getElementById('task-title').value.trim();
  const desc = document.getElementById('task-desc').value.trim();

  if (!title) {
    alert('Введите название задачи!');
    return;
  }

  const task = document.createElement('div');
  task.classList.add('task');

  const taskTitle = document.createElement('h3');
  taskTitle.textContent = title;

  const taskDesc = document.createElement('p');
  taskDesc.textContent = desc;

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Удалить';
  deleteBtn.addEventListener('click', () => {
    task.remove();
  });

  task.appendChild(taskTitle);
  if (desc) task.appendChild(taskDesc);
  task.appendChild(deleteBtn);

  taskList.appendChild(task);

  document.getElementById('task-title').value = '';
  document.getElementById('task-desc').value = '';
});