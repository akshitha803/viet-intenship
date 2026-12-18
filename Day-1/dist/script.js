function clickMe() {
    alert("Button clicked!");
}
// Form
function submitForm() {
    const nameInput = document.getElementById("name");
    if (!nameInput)
        return;
    const name = nameInput.value;
    if (name.trim() === "") {
        alert("Please enter your name");
    }
    else {
        localStorage.setItem("username", name);
        alert("Name saved successfully!");
    }
}
// Show and Hide
function toggle() {
    const content = document.getElementById("content");
    if (!content)
        return;
    content.style.display =
        content.style.display === "none" ? "block" : "none";
}
// Load saved name
window.addEventListener("load", function () {
    const savedName = localStorage.getItem("username");
    const nameInput = document.getElementById("name");
    const content = document.getElementById("content");
    if (savedName && nameInput) {
        nameInput.value = savedName;
    }
    if (savedName && content) {
        content.textContent = "Welcome back, " + savedName + "!";
    }
});
Object.assign(window, {
    clickMe,
    submitForm,
    toggle
});
export {};
