// Wait for the DOM to be fully loaded before running the script
document.addEventListener("DOMContentLoaded", () => {
  // Get references to the HTML elements
  const taskInput = document.getElementById("task-input");
  const addTaskBtn = document.getElementById("add-task-btn");
  const taskList = document.getElementById("task-list");

  // Function to add a new task
  const addTask = () => {
    const taskText = taskInput.value.trim(); // Get text and remove whitespace

    // If the input is empty, do nothing
    if (taskText === "") {
      return;
    }

    // Create the list item element
    const taskItem = document.createElement("li");
    taskItem.className = "task-item";

    // Create the span for the task text
    const textSpan = document.createElement("span");
    textSpan.className = "task-text";
    textSpan.textContent = taskText;

    // Create the delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "✖";

    // Append text and button to the list item
    taskItem.appendChild(textSpan);
    taskItem.appendChild(deleteBtn);

    // Add the new task to the list
    taskList.appendChild(taskItem);

    // Clear the input field and focus it for the next entry
    taskInput.value = "";
    taskInput.focus();
  };

  // Function to handle clicks within the task list
  const handleTaskListClick = (event) => {
    const target = event.target;

    // Check if a delete button was clicked
    if (target.classList.contains("delete-btn")) {
      const taskItem = target.parentElement;
      // Animate out before removing
      taskItem.style.transition = "opacity 0.3s, transform 0.3s";
      taskItem.style.opacity = "0";
      taskItem.style.transform = "translateX(20px)";
      setTimeout(() => taskItem.remove(), 300);
    }

    // Check if the task text was clicked to mark as complete
    if (target.classList.contains("task-text")) {
      const taskItem = target.parentElement;
      taskItem.classList.toggle("completed");
    }
  };

  // Add event listeners
  addTaskBtn.addEventListener("click", addTask);

  // Allow adding tasks by pressing the 'Enter' key
  taskInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
      addTask();
    }
  });

  // Use event delegation for completing and deleting tasks
  taskList.addEventListener("click", handleTaskListClick);
});
