// =====================================================
// Express Server with REST APIs
// =====================================================
// This file creates a web server that handles all requests from the frontend

// Step 1: Import required packages
const express = require('express');      // Express framework for creating server
const cors = require('cors');            // CORS allows frontend to talk to backend
const db = require('./db');              // Import database connection from db.js

// Step 2: Create an Express application
const app = express();

// Step 3: Set up middleware
// Middleware are functions that process requests before they reach our routes
app.use(cors());                         // Enable CORS so frontend can make requests
app.use(express.json());                 // Allow server to read JSON data from requests

// Step 4: Define the port number
// The server will run on this port
const PORT = 3000;

// =====================================================
// API ROUTES (REST APIs)
// =====================================================

// API 1: GET all tasks
// URL: http://localhost:3000/tasks
// Purpose: Fetch all tasks from the database
app.get('/tasks', (req, res) => {
    // SQL query to get all tasks
    const query = 'SELECT * FROM tasks ORDER BY due_date ASC';

    // Execute the query
    db.query(query, (error, results) => {
        // If there's an error, send error message
        if (error) {
            return res.status(500).json({
                success: false,
                message: 'Error fetching tasks',
                error: error.message
            });
        }
        // If successful, send the tasks data
        res.status(200).json({
            success: true,
            data: results
        });
    });
});

// API 2: POST - Add a new task
// URL: http://localhost:3000/tasks
// Purpose: Add a new task to the database
app.post('/tasks', (req, res) => {
    // Get task details from request body
    const { title, description, due_date } = req.body;

    // Validate that required fields are provided
    if (!title || !due_date) {
        return res.status(400).json({
            success: false,
            message: 'Title and due date are required'
        });
    }

    // SQL query to insert new task
    const query = 'INSERT INTO tasks (title, description, due_date, status) VALUES (?, ?, ?, ?)';
    const values = [title, description, due_date, 'Pending'];

    // Execute the query
    db.query(query, values, (error, result) => {
        // If there's an error, send error message
        if (error) {
            return res.status(500).json({
                success: false,
                message: 'Error adding task',
                error: error.message
            });
        }
        // If successful, send success message
        res.status(201).json({
            success: true,
            message: 'Task added successfully',
            taskId: result.insertId
        });
    });
});

// API 3: PUT - Update task status
// URL: http://localhost:3000/tasks/:id
// Purpose: Update the status of a specific task (Pending or Completed)
app.put('/tasks/:id', (req, res) => {
    // Get task ID from URL parameter
    const taskId = req.params.id;
    // Get new status from request body
    const { status } = req.body;

    // Validate status value
    if (!status || (status !== 'Pending' && status !== 'Completed')) {
        return res.status(400).json({
            success: false,
            message: 'Status must be either "Pending" or "Completed"'
        });
    }

    // SQL query to update task status
    const query = 'UPDATE tasks SET status = ? WHERE id = ?';
    const values = [status, taskId];

    // Execute the query
    db.query(query, values, (error, result) => {
        // If there's an error, send error message
        if (error) {
            return res.status(500).json({
                success: false,
                message: 'Error updating task',
                error: error.message
            });
        }

        // Check if task was found and updated
        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        // If successful, send success message
        res.status(200).json({
            success: true,
            message: 'Task status updated successfully'
        });
    });
});

// API 4: DELETE - Delete a task
// URL: http://localhost:3000/tasks/:id
// Purpose: Delete a specific task from the database
app.delete('/tasks/:id', (req, res) => {
    // Get task ID from URL parameter
    const taskId = req.params.id;

    // SQL query to delete task
    const query = 'DELETE FROM tasks WHERE id = ?';

    // Execute the query
    db.query(query, [taskId], (error, result) => {
        // If there's an error, send error message
        if (error) {
            return res.status(500).json({
                success: false,
                message: 'Error deleting task',
                error: error.message
            });
        }

        // Check if task was found and deleted
        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        // If successful, send success message
        res.status(200).json({
            success: true,
            message: 'Task deleted successfully'
        });
    });
});

// =====================================================
// Start the Server
// =====================================================
app.listen(PORT, () => {
    console.log('==========================================');
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
    console.log('==========================================');
    console.log('Available APIs:');
    console.log(`GET    http://localhost:${PORT}/tasks        - Get all tasks`);
    console.log(`POST   http://localhost:${PORT}/tasks        - Add new task`);
    console.log(`PUT    http://localhost:${PORT}/tasks/:id    - Update task status`);
    console.log(`DELETE http://localhost:${PORT}/tasks/:id    - Delete task`);
    console.log('==========================================');
});
