export {};
"use strict";
function addTaskDay1() {
    const input = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");
    if (input.value.trim() === "") {
        alert("Please enter a task");
        return;
    }
    const li = document.createElement("li");
    li.textContent = input.value;
    taskList.appendChild(li);
    input.value = "";
}
function toggleContent() {
    const x = document.getElementById("content");
    x.style.display = x.style.display === "none" ? "block" : "none";
}
function submitFormDay1() {
    const name = document.getElementById("name").value;
    if (name === "") {
        alert("Please enter your name");
    }
    else {
        localStorage.setItem("username", name);
    }
}
