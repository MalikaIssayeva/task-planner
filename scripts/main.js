document.addEventListener("DOMContentLoaded", () => {
    const addButton = document.getElementById("add-btn");
    const taskList = document.getElementById("task-list");

    addButton.addEventListener("click", addfunction);

    function addfunction() {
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

        addReminder.addEventListener("click", saveButton);//

        const statusCompleted = document.createElement('input');
        statusCompleted.classList.add('input-field');
        statusCompleted.type = 'checkbox';

        const uniqueId = `statusCheck-${Date.now()}`;
        statusCompleted.id = uniqueId;

        const label = document.createElement('label');
        label.setAttribute('for', uniqueId);
        label.textContent = 'Finished';

        container.append(taskDescription, timeReminder, addReminder, statusCompleted, label);
        taskList.appendChild(container);
    }


});




// document.addEventListener("DOMContentLoaded", () => {
//     const addButton = document.getElementById("add-btn");
//     const taskList = document.getElementById("task-list");

//     addButton.addEventListener("click", addTask);

//     // Загружаем задачи из localStorage при загрузке страницы
//     loadTasks();

//     function addTask() {
//         const container = document.createElement('div');
//         container.classList.add('container');

//         const taskDescription = document.createElement('textarea');
//         taskDescription.classList.add('input-field');
//         taskDescription.placeholder = 'task...';

//         const timeReminder = document.createElement('input');
//         timeReminder.classList.add('input-field');
//         timeReminder.type = 'datetime-local';

//         const addReminder = document.createElement('button');
//         addReminder.classList.add('input-field');
//         addReminder.textContent = 'Save';

//         const statusCompleted = document.createElement('input');
//         statusCompleted.classList.add('input-field');
//         statusCompleted.type = 'checkbox';

//         const uniqueId = `statusCheck-${Date.now()}`;
//         statusCompleted.id = uniqueId;

//         const label = document.createElement('label');
//         label.setAttribute('for', uniqueId);
//         label.textContent = 'Finished';

//         container.append(taskDescription, timeReminder, addReminder, statusCompleted, label);
//         taskList.appendChild(container);

//         addReminder.addEventListener('click', () => saveTask(container));
//     }

//     function saveTask(container) {
//         const taskDescription = container.querySelector('textarea');
//         const timeReminder = container.querySelector('input[type="datetime-local"]');
//         const statusCompleted = container.querySelector('input[type="checkbox"]');

//         const task = {
//             description: taskDescription.value,
//             reminder: timeReminder.value,
//             completed: statusCompleted.checked,
//         };

//         saveTaskToLocalStorage(task);
//     }

//     function saveTaskToLocalStorage(task) {
//         const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
//         tasks.push(task);
//         localStorage.setItem('tasks', JSON.stringify(tasks));

//         // Перезагружаем задачи на странице после сохранения
//         loadTasks();
//     }

//     function loadTasks() {
//         taskList.innerHTML = ''; // Очищаем список задач перед его перезагрузкой
        
//         const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
//         tasks.forEach(task => {
//             const container = document.createElement('div');
//             container.classList.add('container');

//             const taskDescription = document.createElement('textarea');
//             taskDescription.classList.add('input-field');
//             taskDescription.value = task.description;
//             taskDescription.disabled = true; // Текст нельзя редактировать

//             const timeReminder = document.createElement('input');
//             timeReminder.classList.add('input-field');
//             timeReminder.type = 'datetime-local';
//             timeReminder.value = task.reminder;
//             timeReminder.disabled = true; // Время нельзя редактировать

//             const statusCompleted = document.createElement('input');
//             statusCompleted.classList.add('input-field');
//             statusCompleted.type = 'checkbox';
//             statusCompleted.checked = task.completed;
//             statusCompleted.disabled = true; // Статус нельзя изменять

//             const label = document.createElement('label');
//             label.setAttribute('for', `statusCheck-${Date.now()}`);
//             label.textContent = 'Finished';

//             container.append(taskDescription, timeReminder, statusCompleted, label);
//             taskList.appendChild(container);
//         });
//     }
// });
