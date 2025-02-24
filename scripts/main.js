import { createTask } from "./ui.js";
import { enableDragAndDrop } from "./ui.js";


document.addEventListener("DOMContentLoaded", () => {
    const addButton = document.getElementById("add-btn");
    const taskList = document.getElementById("task-list");
    const deleteButton = document.getElementById("delete");

    loadTasks();
    filterTasks(taskList);

    addButton.addEventListener("click", () => {
        const task = createTask();
        taskList.appendChild(task);
    });

    deleteButton.addEventListener("click", () => {

        document.querySelectorAll('.select-task').forEach(checkbox => {
            checkbox.classList.toggle('hidden'); 
        });

        document.querySelectorAll('.select-task:checked').forEach(checkbox => {
            const taskContainer = checkbox.parentElement;
            const taskId = taskContainer.dataset.id;
            
            localStorage.removeItem(`task-${taskId}`); 
            taskContainer.remove(); 
        });
    });

    enableDragAndDrop();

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

function filterTasks(container) {
    const searchInput = document.getElementById('search');
    const goBtn = document.getElementById('search-btn');
    const filterBtn = document.getElementById('filter-btn');
    const filterModal = document.getElementById('filter-modal');
    const applyFiltersBtn = document.getElementById('apply-filters');
    const statusFilter = document.getElementById('status-filter');
    const alphabeticalFilter = document.getElementById('alphabetical-filter');
    const dateSortFilter = document.getElementById('date-sort');
    const startDateInput = document.getElementById('start-date');
    const endDateInput = document.getElementById('end-date');

    filterBtn.addEventListener('click', () => {
        filterModal.style.display = 'flex';  
    });

    applyFiltersBtn.addEventListener('click', () => {
        filterModal.style.display = 'none';  
        performSearch();
    });

    function performSearch() {
        let tasks = [];

        for (let key in localStorage) {
            if (key.startsWith('task-')) {
                const task = JSON.parse(localStorage.getItem(key));
                tasks.push(task);
            }
        }

        const search = searchInput.value;
        let startDate = startDateInput.value ? new Date(startDateInput.value) : null;
        let endDate = endDateInput.value ? new Date(endDateInput.value) : null;

        if (search) {
            tasks = tasks.filter(task => task.description.toLowerCase().includes(search.toLowerCase()));
        }

        if (startDate || endDate) {
            if (startDate) startDate.setHours(0, 0, 0, 0);
            if (endDate) endDate.setHours(23, 59, 59, 999);

            tasks = tasks.filter(task => {
                const taskDate = new Date(task.time);
                taskDate.setHours(0, 0, 0, 0);

                if (startDate && taskDate < startDate) return false;
                if (endDate && taskDate > endDate) return false;
                return true;
            });
        }

        const statusValue = statusFilter.value;
        if (statusValue === 'completed') {
            tasks = tasks.filter(task => task.completed === true);
        } else if (statusValue === 'unfinished') {
            tasks = tasks.filter(task => task.completed === false);
        }

        const alphabeticalValue = alphabeticalFilter.value;
        if (alphabeticalValue === 'alphabetical') {
            tasks.sort((a, b) => a.description.localeCompare(b.description));
        } else if (alphabeticalValue === 'reverse-alphabetical') {
            tasks.sort((a, b) => b.description.localeCompare(a.description));
        }

        const dateSortValue = dateSortFilter.value;
        if (dateSortValue === 'asc') {
            tasks.sort((a, b) => new Date(a.time) - new Date(b.time));
        } else if (dateSortValue === 'desc') {
            tasks.sort((a, b) => new Date(b.time) - new Date(a.time));
        }

        container.innerHTML = '';
        tasks.forEach(task => {
            const taskElement = createTask(task);
            container.appendChild(taskElement);
        });
    }

    goBtn.addEventListener('click', performSearch);

    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}
