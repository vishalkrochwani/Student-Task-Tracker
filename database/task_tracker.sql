
CREATE DATABASE IF NOT EXISTS task_tracker;

-- Step 2: Use the database
USE task_tracker;

-- Step 3: Create the tasks table
-- This table will store all student tasks with their details
CREATE TABLE IF NOT EXISTS tasks (
    -- id: Unique number for each task (automatically increases)
    id INT AUTO_INCREMENT PRIMARY KEY,

    -- title: The name or heading of the task (max 200 characters)
    title VARCHAR(200) NOT NULL,

    -- description: Detailed information about the task
    description TEXT,

    -- due_date: The deadline date for the task
    due_date DATE NOT NULL,

    -- status: Current state of the task - either "Pending" or "Completed"
    status VARCHAR(20) DEFAULT 'Pending',

    -- created_at: Timestamp when the task was created (automatically set)
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Step 4: Insert some sample data for testing (optional)
INSERT INTO tasks (title, description, due_date, status) VALUES
('Complete Math Assignment', 'Solve problems from Chapter 5', '2025-01-15', 'Pending'),
('Prepare Presentation', 'Create slides for Web Development project', '2025-01-20', 'Pending'),
('Study for Physics Exam', 'Review all chapters and practice problems', '2025-01-25', 'Completed');

-- =====================================================
-- Explanation of Each Column:
-- =====================================================
-- id: A unique identifier for each task. It automatically increases by 1 for each new task.
-- title: The main heading of the task (e.g., "Complete Assignment"). Cannot be empty.
-- description: More details about what the task involves.
-- due_date: The date by which the task should be completed.
-- status: Shows if the task is "Pending" (not done) or "Completed" (done). Default is "Pending".
-- created_at: Records when the task was added to the database.
-- =====================================================
