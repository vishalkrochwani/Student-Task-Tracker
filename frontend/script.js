// =====================================================
// Student Task Tracker - JavaScript Logic
// =====================================================
// This file handles all the frontend functionality

// API base URL - where our backend server is running
const API_URL = 'http://localhost:3000/tasks';

// Variable to store current filter state
let currentFilter = 'all';

// =====================================================
// Function 1: Load all tasks when page opens
// =====================================================
// This function runs automatically when the page loads
function loadTasks() {
    // Show loading message
    const tasksList = document.getElementById('tasksList');
    tasksList.innerHTML = '<p class="loading">Loading tasks...</p>';

    // Fetch tasks from backend using GET request
    fetch(API_URL)
        .then(response => response.json())  // Convert response to JSON
        .then(data => {
            // If data received successfully
            if (data.success) {
                displayTasks(data.data);  // Show tasks on screen
            } else {
                tasksList.innerHTML = '<p class="empty-message">Error loading tasks</p>';
            }
        })
        .catch(error => {
            // If there's a connection error
            console.error('Error:', error);
            tasksList.innerHTML = '<p class="empty-message">Cannot connect to server. Make sure the backend is running.</p>';
        });
}

// =====================================================
// Function 2: Display tasks on the screen
// =====================================================
function displayTasks(tasks) {
    const tasksList = document.getElementById('tasksList');

    // Filter tasks based on current filter
    let filteredTasks = tasks;
    if (currentFilter !== 'all') {
        filteredTasks = tasks.filter(task => task.status === currentFilter);
    }

    // If no tasks found
    if (filteredTasks.length === 0) {
        tasksList.innerHTML = '<p class="empty-message">No tasks found. Add your first task above!</p>';
        return;
    }

    // Create HTML for each task
    let tasksHTML = '';
    filteredTasks.forEach(task => {
        // Format the due date to look nicer
        const dueDate = new Date(task.due_date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        // Determine status class and text
        const statusClass = task.status === 'Completed' ? 'status-completed' : 'status-pending';
        const taskClass = task.status === 'Completed' ? 'completed' : 'pending';

        // Build HTML for this task
        tasksHTML += `
            <div class="task-card ${taskClass}">
                <div class="task-header">
                    <h3 class="task-title">${task.title}</h3>
                    <span class="status-badge ${statusClass}">${task.status}</span>
                </div>
                <p class="task-description">${task.description || 'No description provided'}</p>
                <p class="task-date">📅 Due: ${dueDate}</p>
                <div class="task-actions">
                    <button class="btn btn-status" onclick="toggleTaskStatus(${task.id}, '${task.status}')">
                        ${task.status === 'Pending' ? 'Mark as Completed' : 'Mark as Pending'}
                    </button>
                    <button class="btn btn-delete" onclick="deleteTask(${task.id})">Delete Task</button>
                </div>
            </div>
        `;
    });

    // Display all tasks
    tasksList.innerHTML = tasksHTML;
}

// =====================================================
// Function 3: Add a new task
// =====================================================
// This function is called when the form is submitted
document.getElementById('taskForm').addEventListener('submit', function(event) {
    // Prevent page from reloading
    event.preventDefault();

    // Get values from form inputs
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const dueDate = document.getElementById('dueDate').value;

    // Create task object
    const newTask = {
        title: title,
        description: description,
        due_date: dueDate
    };

    // Send POST request to backend to add task
    fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newTask)  // Convert task object to JSON
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Show success message
            alert('Task added successfully!');
            // Clear the form
            document.getElementById('taskForm').reset();
            // Reload tasks to show new task
            loadTasks();
        } else {
            alert('Error adding task: ' + data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Cannot connect to server. Make sure the backend is running.');
    });
});

// =====================================================
// Function 4: Toggle task status (Pending <-> Completed)
// =====================================================
function toggleTaskStatus(taskId, currentStatus) {
    // Determine new status
    const newStatus = currentStatus === 'Pending' ? 'Completed' : 'Pending';

    // Send PUT request to backend to update status
    fetch(`${API_URL}/${taskId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Reload tasks to show updated status
            loadTasks();
        } else {
            alert('Error updating task: ' + data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Cannot connect to server. Make sure the backend is running.');
    });
}

// =====================================================
// Function 5: Delete a task
// =====================================================
function deleteTask(taskId) {
    // Ask user for confirmation
    if (!confirm('Are you sure you want to delete this task?')) {
        return;  // If user clicks Cancel, stop here
    }

    // Send DELETE request to backend
    fetch(`${API_URL}/${taskId}`, {
        method: 'DELETE'
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Show success message
            alert('Task deleted successfully!');
            // Reload tasks to show updated list
            loadTasks();
        } else {
            alert('Error deleting task: ' + data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Cannot connect to server. Make sure the backend is running.');
    });
}

// =====================================================
// Function 6: Filter tasks (All / Pending / Completed)
// =====================================================
function filterTasks(filter) {
    // Update current filter
    currentFilter = filter;

    // Update active button styling
    const filterButtons = document.querySelectorAll('.btn-filter');
    filterButtons.forEach(button => {
        button.classList.remove('active');
    });
    event.target.classList.add('active');

    // Reload tasks with new filter
    loadTasks();
}

// =====================================================
// Load tasks when page first opens
// =====================================================
// This line runs as soon as the page loads
window.addEventListener('load', loadTasks);
