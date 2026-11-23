const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const subjectInput = document.getElementById("subjectInput");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("focusflowTasks")) || [];

function showDate() {
  let today = new Date();

  document.getElementById("dayName").textContent = today.toLocaleDateString(
    "en-IN",
    { weekday: "long" },
  );

  document.getElementById("todayDate").textContent = today.toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "short",
    },
  );
}

function saveTasks() {
  localStorage.setItem("focusflowTasks", JSON.stringify(tasks));
}

function addTask(title, subject) {
  let newTask = {
    id: Date.now(),
    title: title,
    subject: subject,
    completed: false,
  };

  tasks.unshift(newTask);

  saveTasks();
  displayTasks();
}

function displayTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    let taskItem = document.createElement("div");

    taskItem.className = task.completed ? "task-item completed" : "task-item";

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    checkbox.addEventListener("change", () => {
      toggleTask(task.id);
    });

    let taskInfo = document.createElement("div");
    taskInfo.className = "task-info";

    let title = document.createElement("strong");
    title.textContent = task.title;

    let subject = document.createElement("span");
    subject.textContent = task.subject;

    taskInfo.append(title, subject);

    let deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.textContent = "×";

    deleteButton.addEventListener("click", () => {
      deleteTask(task.id);
    });

    taskItem.append(checkbox, taskInfo, deleteButton);

    taskList.appendChild(taskItem);
  });

  updateProgress();
}

function toggleTask(id) {
  tasks = tasks.map((task) => {
    if (task.id === id) {
      return {
        ...task,
        completed: !task.completed,
      };
    }

    return task;
  });

  saveTasks();
  displayTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);

  saveTasks();
  displayTasks();
}

function updateProgress() {
  let total = tasks.length;

  let completed = tasks.filter((task) => {
    return task.completed;
  }).length;

  let percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  document.getElementById("totalCount").textContent = total;
  document.getElementById("completedCount").textContent = completed;
  document.getElementById("progressPercent").textContent = percentage + "%";
  document.getElementById("progressBar").style.width = percentage + "%";

  document.getElementById("taskLabel").textContent =
    total + (total === 1 ? " task" : " tasks");

  document.getElementById("emptyState").style.display =
    total === 0 ? "block" : "none";

  document.getElementById("clearCompleted").style.display =
    completed > 0 ? "block" : "none";
}

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let title = taskInput.value.trim();
  let subject = subjectInput.value;

  if (title === "") {
    return;
  }

  addTask(title, subject);

  taskForm.reset();
  taskInput.focus();
});

document
  .getElementById("clearCompleted")
  .addEventListener("click", function () {
    tasks = tasks.filter((task) => !task.completed);

    saveTasks();
    displayTasks();
  });

showDate();
displayTasks();
