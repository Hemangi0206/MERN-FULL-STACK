const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const subjectInput = document.getElementById("subjectInput");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("focusflowTasks")) || [];
let currentFilter = "all";

function showDate() {
  let today = new Date();

  document.getElementById("dayName").textContent = today.toLocaleDateString(
    "en-IN",
    {
      weekday: "long",
    },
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

  let filteredTasks = tasks.filter((task) => {
    if (currentFilter === "pending") {
      return !task.completed;
    }

    if (currentFilter === "completed") {
      return task.completed;
    }

    return true;
  });

  filteredTasks.forEach((task) => {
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
    deleteButton.type = "button";
    deleteButton.setAttribute("aria-label", "Delete task");

    deleteButton.addEventListener("click", () => {
      deleteTask(task.id);
    });

    taskItem.append(checkbox, taskInfo, deleteButton);

    taskList.appendChild(taskItem);
  });

  if (tasks.length === 0) {
    document.getElementById("emptyState").style.display = "block";
    document.querySelector("#emptyState h3").textContent =
      "Your plan starts here!";
    document.querySelector("#emptyState p").textContent =
      "Add your first task and make today productive.";
  } else if (filteredTasks.length === 0) {
    document.getElementById("emptyState").style.display = "block";
    document.querySelector("#emptyState h3").textContent = "No tasks found!";
    document.querySelector("#emptyState p").textContent =
      "There are no tasks in this category.";
  } else {
    document.getElementById("emptyState").style.display = "none";
  }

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

  document.getElementById("clearCompleted").style.display =
    completed > 0 ? "block" : "none";

  let message = "Every small step counts. Start today!";

  if (percentage === 100 && total > 0) {
    message = "Amazing! You completed all your tasks!";
  } else if (percentage >= 50) {
    message = "Great progress! Keep it going!";
  } else if (percentage > 0) {
    message = "Good start! Keep moving forward.";
  }

  document.getElementById("progressMessage").textContent = message;
}
document.querySelectorAll(".filter-btn").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");

    button.classList.add("active");

    currentFilter = button.dataset.filter;

    displayTasks();
  });
});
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
