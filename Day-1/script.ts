export {};function clickMe(): void {
    alert("Button clicked!");
}

// Form
function submitForm(): void {
    const nameInput = document.getElementById("name") as HTMLInputElement | null;

    if (!nameInput) return;

    const name = nameInput.value;

    if (name.trim() === "") {
        alert("Please enter your name");
    } else {
        localStorage.setItem("username", name);
        alert("Name saved successfully!");
    }
}

// Show and Hide
function toggle(): void {
    const content = document.getElementById("content");

    if (!content) return;

    content.style.display =
        content.style.display === "none" ? "block" : "none";
}

// Load saved name
window.addEventListener("load", function () {
    const savedName = localStorage.getItem("username");
    const nameInput = document.getElementById("name") as HTMLInputElement | null;
    const content = document.getElementById("content");

    if (savedName && nameInput) {
        nameInput.value = savedName;
    }

    if (savedName && content) {
        content.textContent = "Welcome back, " + savedName + "!";
    }
});