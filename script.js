/* ============================================================
   INTERACTIVE TO-DO LIST — Vanilla JavaScript (script.js)
   ------------------------------------------------------------
   A beginner-friendly to-do app built with pure DOM methods.
   The UI is ALWAYS rendered from the `tasks` array.
   ============================================================ */

/* ============================================================
   1. SELECT THE DOM ELEMENTS WE NEED
   ============================================================ */
const taskForm = document.querySelector('#task-form');
const taskInput = document.querySelector('#task-input');
const taskList = document.querySelector('#task-list');
const counterEl = document.querySelector('#counter');
const emptyState = document.querySelector('#empty-state');
const filterButtons = document.querySelectorAll('.filter-btn');

/* ============================================================
   2. DATA — SINGLE SOURCE OF TRUTH
   ============================================================ */

// Load tasks from Local Storage (bonus feature) or start empty.
let tasks = loadTasks();

// Current filter: 'all' | 'active' | 'completed'
let currentFilter = 'all';

/* ============================================================
   3. LOCAL STORAGE HELPERS (bonus feature — no libraries!)
   ============================================================ */

// Save the tasks array to Local Storage as a JSON string.
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Read tasks from Local Storage. Returns [] if nothing is saved.
function loadTasks() {
    const storedTasks = localStorage.getItem('tasks');
    return storedTasks ? JSON.parse(storedTasks) : [];
}

/* ============================================================
   4. RENDER THE UI FROM THE ARRAY
   ============================================================ */

// Main render function — rebuilds the list every time data changes.
function renderTasks() {
    // Remove every existing <li> from the list (no innerHTML!).
    document.querySelectorAll('.task-item').forEach((item) => item.remove());

    // Build one <li> for each task that passes the current filter.
    const visibleTasks = getFilteredTasks();
    visibleTasks.forEach((task) => {
        const listItem = createTaskElement(task);
        taskList.appendChild(listItem);
    });

    // Keep the counter and the empty state in sync.
    updateCounter();
    updateEmptyState();
}

// Return the tasks we should show, based on the active filter.
function getFilteredTasks() {
    if (currentFilter === 'active') {
        return tasks.filter((task) => !task.completed);
    }
    if (currentFilter === 'completed') {
        return tasks.filter((task) => task.completed);
    }
    return tasks; // 'all'
}

// Create a single <li> element for one task using DOM methods only.
function createTaskElement(task) {
    // <li class="task-item">
    const listItem = document.createElement('li');
    listItem.classList.add('task-item');
    // Add the "completed" class only when the task is done.
    listItem.classList.toggle('completed', task.completed);

    // <input type="checkbox" class="task-checkbox">
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('task-checkbox');
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', () => toggleTask(task.id));

    // <span class="task-text">task text</span>
    const taskText = document.createElement('span');
    taskText.classList.add('task-text');
    taskText.textContent = task.text;

    // <button class="delete-btn">✕</button>
    const deleteButton = document.createElement('button');
    deleteButton.classList.add('delete-btn');
    deleteButton.textContent = '✕';
    deleteButton.setAttribute('aria-label', 'Delete task');
    deleteButton.addEventListener('click', () => deleteTask(task.id));

    // Put all pieces together into the <li>.
    listItem.appendChild(checkbox);
    listItem.appendChild(taskText);
    listItem.appendChild(deleteButton);

    return listItem;
}

/* ============================================================
   5. ADD TASK
   ============================================================ */

// Runs when the form is submitted (Add button OR Enter key).
function addTask(event) {
    event.preventDefault(); // stop the page from reloading

    const text = taskInput.value.trim(); // remove extra spaces

    // Prevent empty tasks.
    if (text === '') {
        return;
    }

    // Add the new task object to the array.
    const newTask = {
        id: Date.now(), // unique id for this task
        text: text,
        completed: false,
    };
    tasks.push(newTask);

    saveTasks(); // keep Local Storage in sync
    taskInput.value = ''; // clear the input field
    renderTasks(); // update the UI
}

/* ============================================================
   6. DELETE TASK
   ============================================================ */

// Remove a task from the array, then re-render the UI.
function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id);
    saveTasks();
    renderTasks();
}

/* ============================================================
   7. TOGGLE TASK (complete / un-complete)
   ============================================================ */

// Flip the completed flag, save, and re-render.
function toggleTask(id) {
    const task = tasks.find((task) => task.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
    }
}

/* ============================================================
   8. LIVE COUNTER
   ============================================================ */

// Show how many tasks are still NOT completed.
function updateCounter() {
    const remaining = tasks.filter((task) => !task.completed).length;
    counterEl.textContent = remaining + ' Tasks Remaining';
}

/* ============================================================
   9. EMPTY STATE
   ============================================================ */

// Show a friendly message when there are no tasks at all.
function updateEmptyState() {
    emptyState.style.display = tasks.length === 0 ? 'block' : 'none';
}

/* ============================================================
   10. FILTER TASKS
   ============================================================ */

// Change the current filter and re-render the list.
function filterTasks(filter) {
    currentFilter = filter;
    renderTasks();
}

// Wire up each filter button.
filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        // Mark the clicked button as the active one.
        filterButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');
        filterTasks(button.dataset.filter);
    });
});

/* ============================================================
   11. EVENT LISTENERS & INITIAL RENDER
   ============================================================ */

// Submit fires when the Add button is clicked OR Enter is pressed.
taskForm.addEventListener('submit', addTask);

// First render — shows saved tasks (or the empty state).
renderTasks();

