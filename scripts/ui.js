export function createTask() {

    const container = document.createElement('div');
    container.classList.add('container');

    const taskDescription = document.createElement('textarea');
    taskDescription.classList.add('input-field');
    taskDescription.id = 'taskDescription';
    taskDescription.placeholder = 'task...';

    const timeReminder = document.createElement('input');
    timeReminder.classList.add('input-field');
    timeReminder.type = 'datetime-local';

    const addReminder = document.createElement('button');
    addReminder.classList.add('input-field');
    addReminder.textContent = 'save';

    const statusCompleted = document.createElement('input');
    statusCompleted.classList.add('input-field');
    statusCompleted.type = 'checkbox';

    const uniqueId = `statusCheck-${Date.now()}`;
    statusCompleted.id = uniqueId;

    const label = document.createElement('label');
    label.setAttribute('for', uniqueId);
    label.textContent = 'Finished';

    container.append(taskDescription, timeReminder, addReminder, statusCompleted, label);
    return container;
}