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

        container.append(taskName);
        document.body.appendChild(container);

    }
});


        // // Создаем элементы ввода
        // const reminderTitle = document.createElement('input');
        // reminderTitle.classList.add('input-field');
        // reminderTitle.id = 'reminderTitle';
        // reminderTitle.type = 'text';
        // reminderTitle.placeholder = 'name';

        // const reminderDescription = document.createElement('textarea');
        // reminderDescription.classList.add('input-field');
        // reminderDescription.id = 'reminderDescription';
        // reminderDescription.placeholder = 'task';

        // const reminderTime = document.createElement('input');
        // reminderTime.classList.add('input-field');
        // reminderTime.id = 'reminderTime';
        // reminderTime.type = 'datetime-local';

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
        