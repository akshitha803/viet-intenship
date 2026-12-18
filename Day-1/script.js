"use strict";
function clickMe() {
    alert("Button clicked!");
}
function toggle() {
    const content = document.getElementById("content");
    if (content) {
        if (content.style.display === "none") {
            content.style.display = "block";
        }
        else {
            content.style.display = "none";
        }
    }
}
function submitForm() {
    const input = document.getElementById("taskInput");
    if (input && input.value) {
        alert("Submitted: " + input.value);
        input.value = "";
    }
}
