// Click
function clickMe() {
    alert("Button clicked!");
}

// Form
function submitForm() {
    let name = document.getElementById("name").value;
    localStorage.setItem("name", name);
    alert("Saved!");
}

// Show and Hide
function toggle() {
    let x = document.getElementById("content");
    x.style.display =
        x.style.display === "none" ? "block" : "none";
}
function clickMe() {
    alert("Button clicked successfully!");
}

function submitForm() {
    let name = document.getElementById("name").value;

    if (name === "") {
        alert("Please enter your name");
    } else {
        localStorage.setItem("username", name);
        alert("Name saved successfully!");
    }
}

function toggle() {
    let content = document.getElementById("content");

    if (content.style.display === "none") {
        content.style.display = "block";
    } else {
        content.style.display = "none";
    }
}
window.onload = function() {
    let savedName = localStorage.getItem("username");

    if (savedName) {
        document.getElementById("name").value = savedName;
        document.getElementById("content").textContent =
            "Welcome back, " + savedName + "!";
    }
};