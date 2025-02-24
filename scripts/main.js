import { createTask } from "./ui.js";
import { enableDragAndDrop } from "./ui.js";

function updateURLState() {
    try {
        const state = {
            search: document.getElementById('search').value,
            statusFilter: document.getElementById('status-filter').value,
            alphabeticalFilter: document.getElementById('alphabetical-filter').value,
            dateSortFilter: document.getElementById('date-sort').value,
            startDate: document.getElementById('start-date').value,
            endDate: document.getElementById('end-date').value,
            tasks: []
        };

        for (let key in localStorage) {
            if (key.startsWith('task-')) {
                const task = JSON.parse(localStorage.getItem(key));
                state.tasks.push(task);
            }
        }

        const stateStr = encodeURIComponent(JSON.stringify(state));
        window.history.replaceState(state, '', `#${stateStr}`); 
    } catch (error) {
        console.error('Failed to update URL state:', error);
    }
}

function loadStateFromURL() {
    try {
        if (!window.location.hash) return false;

        const stateStr = decodeURIComponent(window.location.hash.slice(1));
        const state = JSON.parse(stateStr);

        for (let key in localStorage) {
            if (key.startsWith('task-')) {
                localStorage.removeItem(key);
            }
        }

        if (state.search !== undefined) document.getElementById('search').value = state.search;
        if (state.statusFilter) document.getElementById('status-filter').value = state.statusFilter;
        if (state.alphabeticalFilter) document.getElementById('alphabetical-filter').value = state.alphabeticalFilter;
        if (state.dateSortFilter) document.getElementById('date-sort').value = state.dateSortFilter;
        if (state.startDate) document.getElementById('start-date').value = state.startDate;
        if (state.endDate) document.getElementById('end-date').value = state.endDate;

        if (Array.isArray(state.tasks)) {
            state.tasks.forEach(task => {
                if (task && task.id) {
                    localStorage.setItem(`task-${task.id}`, JSON.stringify(task));
                }
            });
        }

        return true;
    } catch (error) {
        console.error('Failed to load state from URL:', error);
        return false;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const addButton = document.getElementById("add-btn");
    const taskList = document.getElementById("task-list");
    const deleteButton = document.getElementById("delete");

    const stateLoaded = loadStateFromURL();
    
    loadTasks();
    const filterInstance = filterTasks(taskList);
    
    if (stateLoaded) {
        filterInstance.performSearch();
    }

    addButton.addEventListener("click", () => {
        const task = createTask();
        taskList.appendChild(task);
        updateURLState();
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
        updateURLState();
    });

    enableDragAndDrop();

    window.addEventListener('popstate', (event) => {
        loadStateFromURL();
        loadTasks();
        filterInstance.performSearch();
    });
});

export function loadTasks() {
    const taskList = document.getElementById("task-list");
    taskList.innerHTML = ''; 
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
        updateURLState();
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
                if (!task.time) return false;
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
            tasks.sort((a, b) => new Date(a.time || 0) - new Date(b.time || 0));
        } else if (dateSortValue === 'desc') {
            tasks.sort((a, b) => new Date(b.time || 0) - new Date(a.time || 0));
        }

        container.innerHTML = '';
        tasks.forEach(task => {
            const taskElement = createTask(task);
            container.appendChild(taskElement);
        });
    }

    goBtn.addEventListener('click', () => {
        performSearch();
        updateURLState();
    });

    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            performSearch();
            updateURLState();
        }
    });

    return {
        performSearch
    };
}