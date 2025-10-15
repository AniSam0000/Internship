document.addEventListener("DOMContentLoaded", () => {
  // DOM Elements
  const taskForm = document.getElementById("add-task-form");
  const taskInput = document.getElementById("task-input");
  const taskList = document.getElementById("task-list");
  const emptyState = document.getElementById("empty-state");
  const dateElement = document.getElementById("current-date");

  // Set current date
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  dateElement.textContent = new Date().toLocaleDateString("en-IN", options);

  // Load tasks from localStorage or initialize as an empty array
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  // --- Functions ---

  // Saves the current tasks array to localStorage
  const saveTasks = () => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  };

  // Renders the tasks from the array into the HTML list
  const renderTasks = () => {
    // Clear the current list to prevent duplicates
    taskList.innerHTML = "";

    // Show an "empty state" message if there are no tasks
    if (tasks.length === 0) {
      emptyState.classList.remove("hidden");
    } else {
      emptyState.classList.add("hidden");
    }

    // Create and append an HTML list item for each task
    tasks.forEach((task, index) => {
      const li = document.createElement("li");
      li.className = `task-item ${task.completed ? "completed" : ""}`;

      // Add fade-in animation to the last added item
      if (
        index === tasks.length - 1 &&
        !document.querySelector(`[data-id="${task.id}"]`)
      ) {
        li.classList.add("fade-in");
      }
      li.dataset.index = index;
      li.dataset.id = task.id; // Unique identifier for the task

      li.innerHTML = `
                <div class="task-item-details">
                    <span class="complete-checkbox ${
                      task.completed ? "checked" : ""
                    }">
                        ${
                          task.completed
                            ? '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>'
                            : ""
                        }
                    </span>
                    <span class="task-text ${
                      task.completed ? "completed" : ""
                    }">${task.text}</span>
                </div>
                <button class="delete-btn">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            `;
      taskList.appendChild(li);
    });
  };

  // Adds a new task object to the tasks array
  const addTask = (text) => {
    if (text === "") return;

    const newTask = {
      id: Date.now(), // Use timestamp as a simple unique ID
      text: text,
      completed: false,
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();
  };

  // Toggles the 'completed' status of a task
  const toggleComplete = (index) => {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
  };

  // Deletes a task from the tasks array
  const deleteTask = (index) => {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  };

  // --- Event Listeners ---

  // Handle form submission to add a new task
  taskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const taskText = taskInput.value.trim();
    addTask(taskText);
    taskInput.value = "";
  });

  // Handle clicks on the task list for completing or deleting tasks
  taskList.addEventListener("click", (e) => {
    const targetElement = e.target.closest("li");
    if (!targetElement) return;

    const index = parseInt(targetElement.dataset.index, 10);

    // If the delete button was clicked, delete the task
    if (e.target.closest(".delete-btn")) {
      deleteTask(index);
    } else {
      // Otherwise, toggle its completion status
      toggleComplete(index);
    }
  });

  // --- Initial Render ---
  // Render the tasks when the page first loads
  renderTasks();
});
