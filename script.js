let tasksData = {};

const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
const columns = [todo, progress, done];

let dragElement = null;

function createTasks(title, description, column) {
  const taskDiv = document.createElement("div");
  taskDiv.classList.add("task");
  taskDiv.setAttribute("draggable", "true");

  const h2 = document.createElement("h2");
  h2.textContent = title;

  const p = document.createElement("p");
  p.textContent = description;

  const delButton = document.createElement("button");
  delButton.id = "delete-btn";
  delButton.textContent = "Delete";

  delButton.addEventListener("click", function () {
    taskDiv.remove();
    updateTaskCounter();
  });

  taskDiv.append(h2, p, delButton);
  column.appendChild(taskDiv);

  taskDiv.addEventListener("drag", function () {
    dragElement = this;
  });

  return taskDiv;
}

function updateTaskCounter() {
  columns.forEach((col) => {
    const tasks = col.querySelectorAll(".task");
    const count = col.querySelector(".right");
    count.textContent = tasks.length;

    tasksData[col.id] = Array.from(tasks).map((t) => {
      return {
        title: t.querySelector("h2").innerText,
        desc: t.querySelector("p").innerText,
      };
    });

    localStorage.setItem("tasksData", JSON.stringify(tasksData));
  });
}

if (localStorage.getItem("tasksData")) {
  const data = JSON.parse(localStorage.getItem("tasksData"));

  console.log(data);

  for (const col in data) {
    const column = document.querySelector(`#${col}`);

    data[col].forEach((task) => {
      createTasks(task.title, task.desc, column);
    });

    const tasks = column.querySelectorAll(".task");
    const count = column.querySelector(".right");

    count.textContent = tasks.length;
  }
}

const tasks = document.querySelectorAll(".task");

tasks.forEach((task) => {
  task.addEventListener("drag", function (e) {
    dragElement = this;
  });
});

function addDragEventsOnColumn(column) {
  column.addEventListener("dragenter", function (e) {
    e.preventDefault();
    this.classList.add("hover-over");
  });

  column.addEventListener("dragleave", function (e) {
    e.preventDefault();
    this.classList.remove("hover-over");
  });

  column.addEventListener("dragover", function (e) {
    e.preventDefault();
  });

  //* dropped tasks
  column.addEventListener("drop", function (e) {
    e.preventDefault();

    this.appendChild(dragElement);
    this.classList.remove("hover-over");

    updateTaskCounter();
  });
}

addDragEventsOnColumn(todo);
addDragEventsOnColumn(progress);
addDragEventsOnColumn(done);

const toggleModalBtn = document.querySelector("#toggle-madal");
const addTaskModal = document.querySelector(".modal");
const closeTaskModal = document.querySelector(".bg");

toggleModalBtn.addEventListener("click", function () {
  addTaskModal.classList.add("active");
});
closeTaskModal.addEventListener("click", function () {
  addTaskModal.classList.remove("active");
});

const addTaskBtn = document.querySelector("#add-new-task");

addTaskBtn.addEventListener("click", function (e) {
  const taskTitle = document.querySelector("#task-title").value;
  const taskDesc = document.querySelector("#task-description").value;

  if (!taskTitle && !taskDesc) return;
  createTasks(taskTitle, taskDesc, todo);
  updateTaskCounter();
  addTaskModal.classList.remove("active");
});

// localStorage.clear()
