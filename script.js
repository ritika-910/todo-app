function addTask() {
  const input = document.getElementById('task-input');
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement('li');
  li.textContent = taskText;

  // Toggle complete on click
  li.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  // Delete button
  const delBtn = document.createElement('button');
  delBtn.textContent = "Delete";
  delBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // prevent li click event
    li.remove();
  });

  li.appendChild(delBtn);
  document.getElementById('task-list').appendChild(li);

  input.value = "";
}
