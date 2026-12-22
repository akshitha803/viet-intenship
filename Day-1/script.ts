function clickMe(): void {
  alert("Button clicked!");
}

function toggle(): void {
  const content = document.getElementById("content");
  if (content) {
    if (content.style.display === "none") {
      content.style.display = "block";
    } else {
      content.style.display = "none";
    }
  }
}

function submitForm(): void {
  const input = document.getElementById("taskInput") as HTMLInputElement | null;
  if (input && input.value) {
    alert("Submitted: " + input.value);
    input.value = "";
  }
}