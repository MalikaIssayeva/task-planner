import { createTask } from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
    const addButton = document.getElementById("add-btn");
    const taskList = document.getElementById("task-list");

    loadTasks();

    addButton.addEventListener("click", () => {
        const task = createTask();
        taskList.appendChild(task);
    });
});

export function loadTasks() {
    const taskList = document.getElementById("task-list");
    for (let key in localStorage) {
        if (key.startsWith('task-')) {
            const task = JSON.parse(localStorage.getItem(key));
            const taskElement = createTask(task);
            taskList.appendChild(taskElement);
        }
    }
}
