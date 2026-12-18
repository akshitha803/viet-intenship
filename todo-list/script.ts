function addTask(): void {
    const input = document.getElementById("taskInput") as HTMLInputElement | null;
    const taskList = document.getElementById("taskList") as HTMLUListElement | null;

    if (!input || !taskList) {
        console.error("Task input or task list not found!");
        return;
    }

    const task: string = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    const li: HTMLLIElement = document.createElement("li");
    li.textContent = task;

    li.onclick = function (): void {
        li.style.textDecoration =
            li.style.textDecoration === "line-through"
                ? "none"
                : "line-through";
    };

    taskList.appendChild(li);

    input.value = "";
}
export {};