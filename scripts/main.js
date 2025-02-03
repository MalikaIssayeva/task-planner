document.addEventListener("DOMContentLoaded", () => {
    const addButton = document.getElementById("add-btn");
    addButton.addEventListener("click", addfunction);
    function addfunction() {
        const container = document.createElement('div');
        container.classList.add('container');

        const taskName = document.createElement('input');
        taskName.classList.add('input-field');
        taskName.id = 'taskName';
        taskName.type = 'text';
        taskName.placeholder = 'name';

        const taskDescription = document.createElement('textarea');
        taskDescription.classList.add('input-field');
        taskDescription.id = 'taskDescription';
        taskDescription.placeholder= 'task...';

        const timeReminder = document.createElement('input');
        timeReminder.classList.add('input-field');
        timeReminder.id = 'timeReminder';
        timeReminder.type = 'datetime-local';

        const addReminder = document.createElement('button');
        addReminder.classList.add('input-field');
        addReminder.textContent = 'add task';
        addReminder.onclick = function() {
            //
        };
        
        const statusCompleted = document.createElement('input');
        statusCompleted.classList.add('input-field');
        statusCompleted.id = 'statusCheck';
        statusCompleted.value = 'finished';
        statusCompleted.type = 'checkbox';

        container.append(taskName, taskDescription, timeReminder, addReminder, statusCompleted);
        document.body.appendChild(container);

    }
});

        // // Создаем кнопку
        // const addReminderButton = document.createElement('button');
        // addReminderButton.textContent = 'add reminder';
        // addReminderButton.onclick = function() {
        //     addReminder(reminderTitle.value, reminderDescription.value, reminderTime.value);
        // };

        // // Создаем блок для списка напоминаний
        // const reminderList = document.createElement('div');
        // reminderList.classList.add('reminder-list');
        // reminderList.id = 'reminderList';

        // // Собираем все элементы в контейнер
        // container.append(reminderTitle, reminderDescription, reminderTime, addReminderButton, reminderList);

        // // Добавляем контейнер на страницу
        // document.body.appendChild(container);


        // document.addEventListener("DOMContentLoaded", () => {
        //     const addButton = document.getElementById("add-btn");
        //     addButton.addEventListener("click", addfunction);
        
        //     // Загружаем задачи из localStorage, если они есть
        //     loadTasks();
        
        //     function addfunction() {
        //         const container = document.createElement('div');
        //         container.classList.add('container');
        
        //         const taskName = document.createElement('input');
        //         taskName.classList.add('input-field');
        //         taskName.type = 'text';
        //         taskName.placeholder = 'name';
        
        //         // Добавляем новый элемент в контейнер
        //         container.append(taskName);
        //         document.body.appendChild(container);
        
        //         // Сохраняем новое имя задачи в localStorage
        //         saveTask(taskName.value);
        //     }
        
        //     // Функция для сохранения задачи в localStorage
        //     function saveTask(task) {
        //         let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
        //         tasks.push(task);
        //         localStorage.setItem("tasks", JSON.stringify(tasks));
        //     }
        
        //     // Функция для загрузки задач из localStorage
        //     function loadTasks() {
        //         let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
        //         tasks.forEach(task => {
        //             const container = document.createElement('div');
        //             container.classList.add('container');
        
        //             const taskName = document.createElement('input');
        //             taskName.classList.add('input-field');
        //             taskName.type = 'text';
        //             taskName.placeholder = 'name';
        //             taskName.value = task; // Загружаем сохраненное имя задачи
        
        //             container.append(taskName);
        //             document.body.appendChild(container);
        //         });
        //     }
        // });
        