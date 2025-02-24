export function createTask(task = { id: Date.now(), description: '', time: '', completed: false }) {
    const container = document.createElement('div');
    container.classList.add('container');
    container.dataset.id = task.id;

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
