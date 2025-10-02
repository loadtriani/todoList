const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const filterInput = document.getElementById("filterInput");

let tasks = [];
//utama
function renderTasks() {
  taskList.innerHTML = "";
  if (tasks.length === 0) {
    taskList.innerHTML = `<tr><td colspan="4" class="empty">No tasks found</td></tr>`;
    return;
  }

  tasks.forEach((task, index) => {
    let row = document.createElement("tr");
    row.innerHTML = `
      <td>${task.text}</td>
      <td>${task.date || "-"}</td>
      <td>${task.done ? "✅ Done" : "⏳ Pending"}</td>
      <td>
        <button onclick="toggleTask(${index})">${task.done ? "Undo" : "Done"}</button>
        <button class="danger" onclick="deleteTask(${index})">Delete</button>
      </td>
    `;
    taskList.appendChild(row);
  });
}
// tambah task
function addTask() {
  const text = taskInput.value.trim();
  const date = dateInput.value;

  if (!text) {
    alert("Please enter a task!");
    return;
  }

  tasks.push({ text, date, done: false });
  taskInput.value = "";
  dateInput.value = "";
  renderTasks();
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
}
// hapus task dengan id
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}
//hapus semua task
function deleteAllTasks() {
  tasks = [];
  renderTasks();
}
//saring dari status
function filterTasks() {
  const keyword = filterInput.value.toLowerCase();
  const filtered = tasks.filter(task =>
    task.text.toLowerCase().includes(keyword)
  );

  taskList.innerHTML = "";
  if (filtered.length === 0) {
    taskList.innerHTML = `<tr><td colspan="4" class="empty">No matching tasks</td></tr>`;
    return;
  }

  filtered.forEach((task, index) => {
    let row = document.createElement("tr");
    row.innerHTML = `
      <td>${task.text}</td>
      <td>${task.date || "-"}</td>
      <td>${task.done ? "✅ Done" : "⏳ Pending"}</td>
      <td>
        <button onclick="toggleTask(${index})">${task.done ? "Undo" : "Done"}</button>
        <button class="danger" onclick="deleteTask(${index})">Delete</button>
      </td>
    `;
    taskList.appendChild(row);
  });
}

addBtn.addEventListener("click", addTask);
deleteAllBtn.addEventListener("click", deleteAllTasks);
filterInput.addEventListener("input", filterTasks);

renderTasks();
