let allTasks = [];

function addNewTask() {
  let taskText = document.getElementById("taskInput").value;

  if (taskText === "") {
    alert("Please type a task!");
    return;
  }

  let newTask = {
    id: Date.now(),
    text: taskText,
    completed: false,
  };

  allTasks.push(newTask);

  document.getElementById("taskInput").value = "";
  document.getElementById("taskInput").focus();

  saveTasks();
  showAllTasks();
}

function showAllTasks() {
  let tasksList = document.getElementById("tasksList");
  let emptyMsg = document.querySelector(".empty-message");

  tasksList.innerHTML = "";

  if (allTasks.length === 0) {
    emptyMsg.style.display = "block";
    return;
  }

  emptyMsg.style.display = "none";

  allTasks.forEach(function (task) {
    let listItem = document.createElement("li");
    listItem.className = "task-item";

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.checked = task.completed;
    checkbox.onchange = function () {
      toggleTask(task.id);
    };

    let textSpan = document.createElement("span");
    textSpan.className = "task-text";

    if (task.completed) {
      textSpan.classList.add("completed");
    }

    textSpan.textContent = task.text;

    let deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "DELETE";
    deleteBtn.onclick = function () {
      deleteTask(task.id);
    };

    listItem.appendChild(checkbox);
    listItem.appendChild(textSpan);
    listItem.appendChild(deleteBtn);

    tasksList.appendChild(listItem);
  });
}

function toggleTask(taskId) {
  allTasks.forEach(function (task) {
    if (task.id === taskId) {
      task.completed = !task.completed;
    }
  });

  saveTasks();
  showAllTasks();
}

function deleteTask(taskId) {
  allTasks = allTasks.filter(function (task) {
    return task.id !== taskId;
  });

  saveTasks();
  showAllTasks();
}

function handleKeyPress(event) {
  if (event.key === "Enter") {
    addNewTask();
  }
}

function saveTasks() {
  let tasksAsText = JSON.stringify(allTasks);
  localStorage.setItem("myTasks", tasksAsText);
}

function loadTasks() {
  let tasksAsText = localStorage.getItem("myTasks");

  if (tasksAsText) {
    allTasks = JSON.parse(tasksAsText);
  }

  showAllTasks();
}

loadTasks();
