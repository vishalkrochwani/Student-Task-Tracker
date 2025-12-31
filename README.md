# Student Task Tracker

A simple and beginner-friendly web application for students to manage their tasks, assignments, and deadlines. This project demonstrates basic CRUD (Create, Read, Update, Delete) operations using HTML, CSS, JavaScript, Node.js, Express, and MySQL.

## Project Description

The Student Task Tracker allows students to:
- Add new tasks with title, description, and due date
- View all their tasks in an organized manner
- Update task status (mark as Pending or Completed)
- Delete tasks they no longer need
- Filter tasks by status (All, Pending, Completed)

## Technologies Used

### Frontend
- **HTML** - Structure of the web page
- **CSS** - Styling and layout
- **JavaScript** - Client-side logic and API communication

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework

### Database
- **MySQL** - Relational database management system
- **XAMPP** - Local server environment (includes Apache and MySQL)
- **phpMyAdmin** - Database management tool

## Project Structure

```
student-task-tracker/
│
├── frontend/
│   ├── index.html       # Main HTML page
│   ├── style.css        # CSS styling
│   └── script.js        # Frontend JavaScript logic
│
├── backend/
│   ├── server.js        # Express server with REST APIs
│   └── db.js            # Database connection file
│
├── database/
│   └── task_tracker.sql # SQL file to create database and table
│
└── README.md            # Project documentation
```

## Installation and Setup

### Prerequisites

Make sure you have the following installed on your computer:
1. **XAMPP** - [Download here](https://www.apachefriends.org/download.html)
2. **Node.js** - [Download here](https://nodejs.org/)
3. **Text Editor** - VS Code, Sublime Text, or any editor

### Step 1: Download/Clone the Project

Download this project folder to your computer or clone it from the repository.

### Step 2: Set Up the Database

1. **Start XAMPP:**
   - Open XAMPP Control Panel
   - Start **Apache** module
   - Start **MySQL** module

2. **Import the Database:**
   - Open your browser and go to: `http://localhost/phpmyadmin`
   - Click on **"New"** in the left sidebar to create a new database
   - Name it: `task_tracker`
   - Click **"Create"**
   - Select the `task_tracker` database
   - Click on the **"Import"** tab
   - Click **"Choose File"** and select: `database/task_tracker.sql`
   - Click **"Go"** at the bottom
   - You should see a success message

3. **Verify the Database:**
   - In phpMyAdmin, click on `task_tracker` database
   - You should see a table named `tasks`
   - Click on the `tasks` table to see the sample data

### Step 3: Install Backend Dependencies

1. **Open Terminal/Command Prompt:**
   - Navigate to the `backend` folder:
   ```bash
   cd backend
   ```

2. **Initialize Node.js project (if not already done):**
   ```bash
   npm init -y
   ```

3. **Install required packages:**
   ```bash
   npm install express cors mysql2
   ```

   **What each package does:**
   - `express` - Creates the web server
   - `cors` - Allows frontend to communicate with backend
   - `mysql2` - Connects Node.js to MySQL database

### Step 4: Start the Backend Server

1. **Make sure you're in the backend folder:**
   ```bash
   cd backend
   ```

2. **Run the server:**
   ```bash
   node server.js
   ```

3. **You should see:**
   ```
   ==========================================
   🚀 Server is running on http://localhost:3000
   ==========================================
   ✅ Connected to MySQL database successfully!
   ```

4. **Keep this terminal window open** - the server must be running for the application to work.

### Step 5: Open the Frontend

1. **Open your file explorer**
2. **Navigate to the `frontend` folder**
3. **Double-click on `index.html`** - it will open in your default browser
4. **Alternatively**, you can right-click and choose "Open with" → Your preferred browser

### Step 6: Use the Application

1. **Add a Task:**
   - Fill in the task title (e.g., "Complete Math Homework")
   - Add a description (optional)
   - Select a due date
   - Click "Add Task"

2. **View Tasks:**
   - All tasks are displayed below the form
   - Use filter buttons to see All, Pending, or Completed tasks

3. **Update Task Status:**
   - Click "Mark as Completed" to change status to Completed
   - Click "Mark as Pending" to change status back to Pending

4. **Delete a Task:**
   - Click "Delete Task" button
   - Confirm the deletion when prompted

## API Endpoints

The backend provides these REST APIs:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Get all tasks |
| POST | `/tasks` | Add a new task |
| PUT | `/tasks/:id` | Update task status |
| DELETE | `/tasks/:id` | Delete a task |

## Common Errors and Solutions

### Error 1: "Cannot connect to server"
**Problem:** Backend server is not running

**Solution:**
- Open terminal and navigate to `backend` folder
- Run: `node server.js`
- Make sure you see the success message

### Error 2: "Error connecting to database"
**Problem:** MySQL is not running or database doesn't exist

**Solution:**
- Open XAMPP Control Panel
- Make sure **MySQL** is started (green indicator)
- Check if database `task_tracker` exists in phpMyAdmin
- Verify database credentials in `backend/db.js` (user: root, password: empty)

### Error 3: "Cannot GET /"
**Problem:** Trying to access backend URL directly in browser

**Solution:**
- Don't open `http://localhost:3000` in browser
- Instead, open the `frontend/index.html` file directly

### Error 4: "npm: command not found"
**Problem:** Node.js is not installed or not in PATH

**Solution:**
- Download and install Node.js from [nodejs.org](https://nodejs.org/)
- Restart your terminal after installation
- Verify by running: `node --version`

### Error 5: Tasks not showing
**Problem:** Sample data not imported or wrong database selected

**Solution:**
- Go to phpMyAdmin
- Select `task_tracker` database
- Click on `tasks` table
- Verify there are rows in the table
- If empty, re-import the SQL file

### Error 6: CORS Error
**Problem:** Browser blocking requests from frontend to backend

**Solution:**
- Make sure `cors` package is installed
- Check if `app.use(cors())` is present in `server.js`
- Restart the backend server

## Testing the Application

1. **Test Adding a Task:**
   - Add a task with all fields filled
   - Check if it appears in the task list
   - Check in phpMyAdmin if the task is saved in database

2. **Test Filtering:**
   - Add both pending and completed tasks
   - Click filter buttons to test filtering

3. **Test Status Update:**
   - Mark a pending task as completed
   - Verify the status badge changes
   - Check database to confirm status updated

4. **Test Deletion:**
   - Delete a task
   - Verify it's removed from the list
   - Check database to confirm deletion

## Project Features

- Clean and simple user interface
- Responsive design (works on mobile and desktop)
- Real-time updates without page refresh
- Color-coded status badges
- Confirmation before deleting tasks
- Filter tasks by status
- Detailed comments in code for learning

## Future Enhancements (Optional)

If you want to expand this project, you could add:
- User authentication (login/signup)
- Task priority levels (High, Medium, Low)
- Task categories (Assignment, Project, Exam)
- Search functionality
- Edit existing tasks
- Due date reminders
- Export tasks to PDF

## Learning Outcomes

By completing this project, you will learn:
- How to create a REST API using Express.js
- How to connect Node.js to MySQL database
- How to perform CRUD operations
- How to use fetch API for HTTP requests
- How to structure a full-stack web application
- Basic frontend-backend communication
- Database design and SQL queries

## Credits

This project was created as a beginner-friendly demonstration of full-stack web development using basic technologies suitable for 1st semester university students.

## License

This project is free to use for educational purposes.

---

**Happy Coding!** If you encounter any issues, make sure to:
1. Check that XAMPP MySQL is running
2. Check that the backend server is running
3. Check browser console for error messages
4. Verify database exists and has the correct table structure
