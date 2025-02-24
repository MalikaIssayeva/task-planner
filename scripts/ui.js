export function createTask(task = { id: Date.now(), description: '', time: '', completed: false }) {
    const container = document.createElement('div');
    container.classList.add('task', 'container');
    container.dataset.id = task.id;
    container.setAttribute("draggable", "true");

    const taskDescription = document.createElement('textarea');
    taskDescription.classList.add('input-field');
    taskDescription.id = 'taskDescription';
    taskDescription.placeholder = 'task...';
    taskDescription.value = task.description;

    const timeReminder = document.createElement('input');
    timeReminder.id = 'date';
    timeReminder.classList.add('input-field');
    timeReminder.type = 'datetime-local';
    timeReminder.value = task.time;

    const addReminder = document.createElement('button');
    addReminder.classList.add('input-field');
    addReminder.textContent = 'save';

    const statusCompleted = document.createElement('input');
    statusCompleted.classList.add('input-field');
    statusCompleted.type = 'checkbox';
    statusCompleted.checked = task.completed;

    const uniqueId = `statusCheck-${task.id}`;
    statusCompleted.id = uniqueId;

    const label = document.createElement('label');
    label.setAttribute('for', uniqueId);
    label.textContent = 'Finished';

    const selectCheckbox = document.createElement('input');
    selectCheckbox.type = 'checkbox';
    selectCheckbox.classList.add('select-task', 'hidden');

    const deleteId = `id-${task.id}`;
    selectCheckbox.id = deleteId;

    const deleteLabel = document.createElement('label');
    deleteLabel.setAttribute('for', deleteId);
    deleteLabel.textContent = 'Delete';
    deleteLabel.classList.add('select-task', 'hidden')

    addReminder.addEventListener('click', () => {
        const currentTask = {
            id: task.id,
            description: taskDescription.value,
            time: timeReminder.value,
            completed: statusCompleted.checked
        };
        localStorage.setItem(`task-${task.id}`, JSON.stringify(currentTask));
        container.style.backgroundColor = '#bdccc6cc';
    });

    container.append(taskDescription, timeReminder, addReminder, statusCompleted, label, selectCheckbox, deleteLabel);
    return container;
}

export function enableDragAndDrop() {
    const taskList = document.getElementById("task-list");
    let draggedItem = null;

    taskList.addEventListener("dragstart", (e) => {
        if (e.target.classList.contains("task")) {
            draggedItem = e.target;
            e.target.classList.add("dragging");
        }
    });

    taskList.addEventListener("dragover", (e) => {
        e.preventDefault();
        const afterElement = getDragAfterElement(taskList, e.clientY);
        if (afterElement == null) {
            taskList.appendChild(draggedItem);
        } else {
            taskList.insertBefore(draggedItem, afterElement);
        }
    });

    taskList.addEventListener("drop", () => {
        draggedItem.classList.remove("dragging");
        draggedItem = null;
        updateLocalStorage();
    });

    taskList.addEventListener("dragend", () => {
        if (draggedItem) {
            draggedItem.classList.remove("dragging");
        }
    });
}

function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll(".task:not(.dragging)")];
    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
            return { offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}

function updateLocalStorage() {
    const tasks = document.querySelectorAll('.task');
    tasks.forEach((task, index) => {
        const taskId = task.dataset.id;
        const taskData = JSON.parse(localStorage.getItem(`task-${taskId}`));
        taskData.position = index; 
        localStorage.setItem(`task-${taskId}`, JSON.stringify(taskData));
    });
}
