export {};
  function addTaskDay1(): void {
  const input = document.getElementById("taskInput") as HTMLInputElement;
  const taskList = document.getElementById("taskList") as HTMLElement;

  if (input.value.trim() === "") {
    alert("Please enter a task");
    return;
  }

  const li = document.createElement("li");
  li.textContent = input.value;
  taskList.appendChild(li);
  input.value = "";
}

function toggleContent(): void {
  const x = document.getElementById("content") as HTMLElement;
  x.style.display = x.style.display === "none" ? "block" : "none";
}

function submitFormDay1(): void {
  const name = (document.getElementById("name") as HTMLInputElement).value;

  if (name === "") {
    alert("Please enter your name");
  } else {
    localStorage.setItem("username", name);
  }
}