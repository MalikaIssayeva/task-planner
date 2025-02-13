import { createTask } from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
    const addButton = document.getElementById("add-btn");
    const taskList = document.getElementById("task-list");

    addButton.addEventListener("click", () => {
        const container = createTask();
        taskList.appendChild(container);
    });
});
