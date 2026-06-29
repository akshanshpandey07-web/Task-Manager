const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

let tasks = [];

function addTask() {
    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    let newTask = {
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    taskInput.value = "";
    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {
        let task = tasks[i];

        let li = document.createElement("li");
        if (task.completed) {
            li.classList.add("completed");
        }

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.classList.add("task-checkbox");
        checkbox.checked = task.completed;
        checkbox.addEventListener("change", function () {
            toggleComplete(i);
        });

        let span = document.createElement("span");
        span.classList.add("task-text");
        span.textContent = task.text;
        span.addEventListener("click", function () {
            toggleComplete(i);
        });

        let delBtn = document.createElement("button");
        delBtn.classList.add("delete-btn");
        delBtn.textContent = "Delete";
        delBtn.addEventListener("click", function () {
            deleteTask(i);
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(delBtn);

        taskList.appendChild(li);
    }

    updateTaskCount();
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

function updateTaskCount() {
    if (tasks.length === 0) {
        taskCount.textContent = "No tasks yet";
        return;
    }

    let pending = tasks.filter(t => !t.completed).length;
    taskCount.textContent = pending + " task(s) left out of " + tasks.length;
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});