// TASKFLOW - PRODUCTIVITY TRACKER

// SELECT HTML ELEMENTS

const taskForm = document.getElementById("taskForm");
const taskTitle = document.getElementById("taskTitle");
const taskCategory = document.getElementById("taskCategory");
const taskDueDate = document.getElementById("taskDueDate");

const taskContainer = document.getElementById("taskContainer");
const searchInput = document.getElementById("searchInput");
const sortTasks = document.getElementById("sortTasks");
const categoryFilter = document.getElementById("categoryFilter");
const clearCompleted = document.getElementById("clearCompleted");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const activeTasks = document.getElementById("activeTasks");
const overdueTasks = document.getElementById("overdueTasks");

const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const progressBar = document.getElementById("progressBar");

const themeToggle = document.getElementById("themeToggle");
const currentDate = document.getElementById("currentDate");


// DISPLAY CURRENT DATE

const today = new Date();

currentDate.textContent = today.toLocaleDateString("en-US", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
});


// LOCAL STORAGE SETUP

let tasks = JSON.parse(localStorage.getItem("taskflowTasks")) || [];
let currentFilter = "all";

// SAVE TASKS TO LOCAL STORAGE

function saveTasks() {
    localStorage.setItem("taskflowTasks", JSON.stringify(tasks));
}

// THEME TOGGLE

function applyTheme(theme) {
    document.body.classList.toggle("light-theme", theme === "light");
    localStorage.setItem("taskflowTheme", theme);

    themeToggle.textContent = theme === "light" ? "🌙Dark Mode" : "☀️Light Mode";
}

// HANDLE THEME TOGGLE BUTTON

themeToggle.addEventListener("click", function () {
    const currentTheme = document.body.classList.contains("light-theme") ? "light" : "dark";
    const newTheme = currentTheme === "light" ? "dark" : "light";
    applyTheme(newTheme);
});

// APPLY SAVED THEME ON PAGE LOAD

const savedTheme = localStorage.getItem("taskflowTheme") || "dark";
applyTheme(savedTheme);


// CREATE AND UPDATE TASKS

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskData = {
    title: taskTitle.value.trim(),
    category: taskCategory.value,
    dueDate: taskDueDate.value,
  };

  // CHECKS IF WE ARE EDITING AN EXISTING TASK

  const editingId = taskForm.dataset.editingId;

    if (editingId) {

        // UPDATE EXISTING TASK

        tasks = tasks.map(function (task) {
            if (task.id === Number(editingId)) {
                return {
                    ...task,
                    ...taskData
                };
            }
            return task;
        });

        // CLEAR EDITING MODE

        delete taskForm.dataset.editingId;
        taskForm.querySelector('button[type="submit"]').textContent = "Add Task";
    } else {
        
        // CREATE NEW TASK

        const newTask = {
            id: Date.now(),
            ...taskData,
            completed: false
        };

        tasks.push(newTask);
    }

    // UPDATE DISPLAY

    renderTasks();

    // CLEAR FORM

    taskForm.reset();

});

// MARK TASK AS COMPLETED

function toggleTaskCompletion(taskId) {
    tasks = tasks.map(function (task) {
        if (task.id === taskId) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    renderTasks();
} 

// HANDLE TASK BUTTON CLICKS

taskContainer.addEventListener("click", function (event) {
    const clickedButton = event.target.closest("button");

    if (!clickedButton) return;

    const taskId = Number(clickedButton.dataset.id);

    if (clickedButton.classList.contains("complete-btn")) {
        toggleTaskCompletion(taskId);
    }

    if (clickedButton.classList.contains("edit-btn")) {
        editTask(taskId);
    }

    if (clickedButton.classList.contains("delete-btn")) {
        deleteTask(taskId);
    }
});

// EDIT EXISTING TASK

function editTask(taskId) {
    const taskToEdit = tasks.find(function (task) {
        return task.id === taskId;
    });

    if (!taskToEdit) return;

    taskTitle.value = taskToEdit.title;
    taskCategory.value = taskToEdit.category;
    taskDueDate.value = taskToEdit.dueDate;

    taskForm.dataset.editingId = taskId;

    taskForm.querySelector('button[type="submit"]').textContent = "Save Changes";

    taskTitle.focus();
}

// DELETE TASK

function deleteTask(taskId) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    tasks = tasks.filter(function (task) {
        return task.id !== taskId;
    });

    renderTasks();
}

// CLEAR ALL COMPLETED TASKS

function clearCompletedTasks() {
    const hasCompletedTasks = tasks.some(function (task) {
        return task.completed === true;
    });

    if (!hasCompletedTasks) {
        alert("There are no completed tasks to clear.");
        return;
    }

    const confirmClear = confirm(
        "Are you sure you want to delete all completed tasks?"
    );

    if (!confirmClear) return;

    tasks = tasks.filter(function (task) {
        return task.completed === false;
    });

    renderTasks();
}

// UPDATE DASHBOARD STATISTICS

function updateStatistics() {

  // TOTAL NUMBER OF TASKS
  const total = tasks.length;

  // NUMBER OF COMPLETED TASKS
  const completed = tasks.filter(function (task) {
      return task.completed === true;
    }).length;

  // NUMBER OF ACTIVE TASKS
  const active = tasks.filter(function (task) {
      return task.completed === false;
    }).length;

  // NUMBER OF OVERDUE TASKS
  const overdue = tasks.filter(function (task) {
      return isOverdue(task);
    }).length;

  // DISPLAY STATISTICS

  totalTasks.textContent = total;
  completedTasks.textContent = completed;
  activeTasks.textContent = active;
  overdueTasks.textContent = overdue;
}

// CHECK IF TASK IS OVERDUE

function isOverdue(task) {
    if (!task.dueDate || task.completed) return false;

    const today = new Date(); 
    today.setHours(0, 0, 0, 0);

    const dueDate = new Date(task.dueDate + "T00:00:00");

    return dueDate < today;
}

// FORMAT TASK DUE DATES

function formatDueDate(dueDate) {
    if (!dueDate) return "No due date";

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const due = new Date(dueDate + "T00:00:00");

    const difference = Math.round(
        (due - today) / (1000 * 60 * 60 * 24)
    );

    if (difference < 0) {
        return `Overdue by ${Math.abs(difference)} ${
            Math.abs(difference) === 1 ? "day" : "days"
        }`;
    }

    if (difference === 0) return "Due Today";

    if (difference === 1) return "Due Tomorrow";

    return `Due in ${difference} days`;
}

// UPDATE TASK PROGRESS

function updateProgress() {
    const total = tasks.length;

    const completed = tasks.filter(function (task) {
        return task.completed === true;
    }).length;

    // CALCULATE COMPLETION PERCENTAGE

    const percentage = total === 0
    ? 0
    : Math.round((completed / total) * 100);

    // UPDATE PROGRESS TEXT

    progressText.textContent = `${percentage}% Completed`;

    // UPDATE PROGRESS BAR WIDTH

    progressFill.style.width = `${percentage}%`;

    // UPDATE ACCESSIBILITY VALUE

    progressBar.setAttribute("aria-valuenow", percentage);
}


// RENDER TASKS

function renderTasks() {
    saveTasks();
  taskContainer.innerHTML = "";

   updateStatistics();
   updateProgress();

  // CHECK IF THERE ARE NO TASKS
  if (tasks.length === 0) {
      taskContainer.innerHTML = `
          <div class="empty-state">
              <h3>No tasks yet 📝</h3>
              <p>Your productivity journey starts here. Add your first task to get started!</p>
           </div>
        `;
        return;
    }

    // FILTER TASKS

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(function (task) {
            return !task.completed;
        });

    } else if (currentFilter === "completed") {
        filteredTasks = tasks.filter(function (task) {
            return task.completed;
        }); 
    }

    // FILTER BY CATEGORY

   const selectedCategory = categoryFilter.value;

  if (selectedCategory !== "all") {
     filteredTasks = filteredTasks.filter(function (task) {
          return task.category === selectedCategory;
        });
    }

    // SEARCH TASKS

    const searchTerm = searchInput.value.trim().toLowerCase();

    filteredTasks = filteredTasks.filter(function (task) {
        return task.title.toLowerCase().includes(searchTerm);
    });

    // SORT TASKS

   const sortOption = sortTasks.value;

    filteredTasks.sort(function (a, b) {
       if (sortOption === "newest") {
           return b.id - a.id;
        }

        if (sortOption === "oldest") {
            return a.id - b.id;
        }

        if (sortOption === "due-asc") {
            return new Date(a.dueDate || "9999-12-31") -
            new Date(b.dueDate || "9999-12-31");
       }

       if (sortOption === "due-desc") {
           return new Date(b.dueDate || "0001-01-01") -
            new Date(a.dueDate || "0001-01-01");
        }
    });

    // CHECK IF FILTER HAS NO RESULTS
    
    if (filteredTasks.length === 0) {
        taskContainer.innerHTML = `
            <div class="empty-state">
                <h3>No matching tasks 🔍</h3>
                <p>Try changing your search or filters to find your tasks.</p>
            </div>
        `;
        return;
    }


    filteredTasks.forEach(function (task) {
        const taskCard = document.createElement("article");

      taskCard.className = `task-card ${task.completed ? "completed" : isOverdue(task) ? "overdue" : ""}`;

    
      taskCard.innerHTML = `
          <div class="task-card-header">
              <h3 class="task-title">${task.title}</h3>
              <span class="task-category ${task.category.toLowerCase()}">${task.category}</span>
              ${isOverdue(task) ? '<span class="overdue-label">Overdue</span>' : ""}
           </div>

           <div class="task-card-footer">
               <span class="task-date">${formatDueDate(task.dueDate)}</span>

              <div class="task-actions">
                  <button
                      class="edit-btn"
                      data-id="${task.id}"
                      type="button"
                      > Edit
                  </button>
                  <button
                     class="complete-btn"
                      data-id="${task.id}"
                      type="button"
                      >${task.completed ? "Undo" : "Complete"}
                  </button>
                  <button
                      class="delete-btn"
                      data-id="${task.id}"
                      type="button"
                      > Delete
                  </button>
              </div>
           </div>
       `;
       taskContainer.appendChild(taskCard);
    });
}

// HANDLE TASK FILTERS

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {

    // UPDATE CURRENT FILTER
    currentFilter = button.dataset.filter;

    // UPDATE ACTIVE BUTTON STYLE
    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    // DISPLAY FILTERED TASKS
    renderTasks();
  });
});

// HANDLE SEARCH SEARCH

searchInput.addEventListener("input", function () {
    renderTasks();
});

// HANDLE CATEGORY FILTERING

categoryFilter.addEventListener("change", function () {
    renderTasks();
});

// HANDLE SORTING

sortTasks.addEventListener("change", function () {
    renderTasks();
});

// HANDLE CLEAR COMPLETED TASKS BUTTON

clearCompleted.addEventListener("click", function () {
    clearCompletedTasks();
});

// DISPLAY SAVED TASKS ON PAGE LOAD

renderTasks();