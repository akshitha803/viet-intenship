"use strict";
function addTask() {
    const input = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");
    if (!input || !taskList) {
        console.error("Task input or task list not found!");
        return;
    }
    const task = input.value.trim();
    if (task === "") {
        alert("Please enter a task!");
        return;
    }
    const li = document.createElement("li");
    li.textContent = task;
    li.onclick = function () {
        li.style.textDecoration =
            li.style.textDecoration === "line-through"
                ? "none"
                : "line-through";
    };
    taskList.appendChild(li);
    input.value = "";
}
