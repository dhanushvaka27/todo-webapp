// ==========================================
// TO-DO APPLICATION
// ==========================================

let tasks = JSON.parse(
    localStorage.getItem("todoTasks")
) || [];

let currentFilter = "all";

let editingTaskId = null;


// ==========================================
// SAVE TASKS
// ==========================================

function saveTasks() {

    localStorage.setItem(
        "todoTasks",
        JSON.stringify(tasks)
    );
}


// ==========================================
// ADD TASK
// ==========================================

function addTask() {

    const input =
        document.getElementById("taskInput");

    const date =
        document.getElementById("taskDate").value;

    const time =
        document.getElementById("taskTime").value;

    const title =
        input.value.trim();


    if (title === "") {

        alert("Please enter a task.");

        input.focus();

        return;
    }


    const task = {

        id: Date.now(),

        title: title,

        date: date,

        time: time,

        completed: false

    };


    tasks.push(task);

    saveTasks();

    input.value = "";

    document.getElementById(
        "taskDate"
    ).value = "";

    document.getElementById(
        "taskTime"
    ).value = "";


    displayTasks();
}


// ==========================================
// DISPLAY TASKS
// ==========================================

function displayTasks() {

    const taskList =
        document.getElementById("taskList");

    const search =
        document.getElementById("searchInput")
            .value
            .toLowerCase();


    let filteredTasks =
        tasks.filter(task =>
            task.title
                .toLowerCase()
                .includes(search)
        );


    // FILTER

    if (currentFilter === "active") {

        filteredTasks =
            filteredTasks.filter(
                task => !task.completed
            );
    }


    if (currentFilter === "completed") {

        filteredTasks =
            filteredTasks.filter(
                task => task.completed
            );
    }


    // EMPTY STATE

    if (filteredTasks.length === 0) {

        taskList.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">
                    📝
                </div>

                <h2>No tasks found</h2>

                <p>
                    Add a task or change your filter.
                </p>

            </div>

        `;

    } else {

        taskList.innerHTML = "";

        filteredTasks.forEach(task => {

            taskList.appendChild(
                createTaskElement(task)
            );

        });
    }


    updateStats();
}


// ==========================================
// CREATE TASK ELEMENT
// ==========================================

function createTaskElement(task) {

    const div =
        document.createElement("div");

    div.className = "task-item";

    if (task.completed) {

        div.classList.add("completed");
    }


    let dateText = "";

    if (task.date) {

        dateText =
            `📅 ${formatDate(task.date)}`;
    }


    let timeText = "";

    if (task.time) {

        timeText =
            `⏰ ${formatTime(task.time)}`;
    }


    div.innerHTML = `

        <div
            class="check"
            onclick="toggleTask(${task.id})">
        </div>

        <div class="task-content">

            <div class="task-title">
                ${escapeHTML(task.title)}
            </div>

            <div class="task-meta">

                ${dateText}

                ${timeText}

            </div>

        </div>

        <div class="actions">

            <button
                title="Edit"
                onclick="openEdit(${task.id})">
                ✏️
            </button>

            <button
                title="Delete"
                onclick="deleteTask(${task.id})">
                🗑️
            </button>

        </div>
    `;


    return div;
}


// ==========================================
// COMPLETE / UNCOMPLETE
// ==========================================

function toggleTask(id) {

    const task =
        tasks.find(task => task.id === id);


    if (task) {

        task.completed =
            !task.completed;

        saveTasks();

        displayTasks();
    }
}


// ==========================================
// DELETE TASK
// ==========================================

function deleteTask(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this task?"
        );


    if (!confirmDelete) {

        return;
    }


    tasks =
        tasks.filter(
            task => task.id !== id
        );


    saveTasks();

    displayTasks();
}


// ==========================================
// EDIT TASK
// ==========================================

function openEdit(id) {

    const task =
        tasks.find(task => task.id === id);


    if (!task) {

        return;
    }


    editingTaskId = id;


    document.getElementById(
        "editInput"
    ).value = task.title;


    document.getElementById(
        "editDate"
    ).value = task.date || "";


    document.getElementById(
        "editTime"
    ).value = task.time || "";


    document.getElementById(
        "editModal"
    ).classList.add("show");
}


// ==========================================
// SAVE EDIT
// ==========================================

function saveEdit() {

    const task =
        tasks.find(
            task => task.id === editingTaskId
        );


    if (!task) {

        return;
    }


    const newTitle =
        document.getElementById(
            "editInput"
        ).value.trim();


    if (newTitle === "") {

        alert("Task cannot be empty.");

        return;
    }


    task.title = newTitle;

    task.date =
        document.getElementById(
            "editDate"
        ).value;

    task.time =
        document.getElementById(
            "editTime"
        ).value;


    saveTasks();

    closeModal();

    displayTasks();
}


// ==========================================
// CLOSE MODAL
// ==========================================

function closeModal() {

    document.getElementById(
        "editModal"
    ).classList.remove("show");

    editingTaskId = null;
}


// ==========================================
// FILTER
// ==========================================

function setFilter(filter, button) {

    currentFilter = filter;


    document
        .querySelectorAll(".filter")
        .forEach(btn =>
            btn.classList.remove("active")
        );


    button.classList.add("active");


    displayTasks();
}


// ==========================================
// CLEAR COMPLETED
// ==========================================

function clearCompleted() {

    tasks =
        tasks.filter(
            task => !task.completed
        );


    saveTasks();

    displayTasks();
}


// ==========================================
// UPDATE STATS
// ==========================================

function updateStats() {

    const total =
        tasks.length;


    const completed =
        tasks.filter(
            task => task.completed
        ).length;


    const active =
        total - completed;


    document.getElementById(
        "totalTasks"
    ).textContent = total;


    document.getElementById(
        "completedTasks"
    ).textContent = completed;


    document.getElementById(
        "taskCount"
    ).textContent =
        `${active} active task${active !== 1 ? "s" : ""}`;
}


// ==========================================
// FORMAT DATE
// ==========================================

function formatDate(date) {

    const parts =
        date.split("-");


    if (parts.length !== 3) {

        return date;
    }


    return `${parts[2]}/${parts[1]}/${parts[0]}`;
}


// ==========================================
// FORMAT TIME
// ==========================================

function formatTime(time) {

    const parts =
        time.split(":");

    let hour =
        parseInt(parts[0]);

    const minute =
        parts[1];


    const period =
        hour >= 12 ? "PM" : "AM";


    hour =
        hour % 12 || 12;


    return `${hour}:${minute} ${period}`;
}


// ==========================================
// SECURITY
// ==========================================

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}


// ==========================================
// ENTER KEY
// ==========================================

document
    .getElementById("taskInput")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            addTask();
        }

    });


// ==========================================
// CLOSE MODAL WHEN CLICKING OUTSIDE
// ==========================================

document
    .getElementById("editModal")
    .addEventListener("click", function(event) {

        if (event.target === this) {

            closeModal();
        }

    });


// ==========================================
// INITIAL LOAD
// ==========================================

displayTasks();