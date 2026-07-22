// ===============================
// Step 1: Get HTML Elements
// ===============================

// Get the input box
const taskInput = document.getElementById("taskInput");

// Get the Add button
const addBtn = document.getElementById("addBtn");

// Get the <ul> where tasks will be displayed
const taskList = document.getElementById("taskList");

// ===============================
// Step 2: Load Tasks from localStorage
// ===============================

// Check if tasks already exist in localStorage
// If yes, convert them back into an array
// If no, create an empty array

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ===============================
// Step 3: Display Saved Tasks
// ===============================

// Show tasks when the page loads
displayTasks();

// ===============================
// Step 4: Add Event Listener
// ===============================

// When Add button is clicked,
// call addTask()

addBtn.addEventListener("click", addTask);

// ===============================
// Step 5: Add Task Function
// ===============================

function addTask() {

    // Get text from input box
    const task = taskInput.value.trim();

    // Check if input is empty
    if (task === "") {
        alert("Please enter a task.");
        return;
    }

    // Add task into array
    tasks.push(task);

    // Save updated array into localStorage
    localStorage.setItem("tasks", JSON.stringify(tasks));

    // Clear input box
    taskInput.value = "";

    // Update UI
    displayTasks();
}

// ===============================
// Step 6: Display Tasks
// ===============================

function displayTasks() {

    // Remove all old tasks
    taskList.innerHTML = "";

    // Loop through every task
    tasks.forEach(function (task, index) {

        // Create <li>
        const li = document.createElement("li");

        // Add task text
        li.textContent = task;

        // Create Delete button
        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        // Delete task on click
        deleteBtn.addEventListener("click", function () {

            // Remove task from array
            tasks.splice(index, 1);

            // Update localStorage
            localStorage.setItem("tasks", JSON.stringify(tasks));

            // Refresh UI
            displayTasks();

        });

        // Add button inside <li>
        li.appendChild(deleteBtn);

        // Add <li> inside <ul>
        taskList.appendChild(li);

    });

}