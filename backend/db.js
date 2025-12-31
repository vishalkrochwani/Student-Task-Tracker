// =====================================================
// Database Connection File
// =====================================================
// This file creates a connection between Node.js and MySQL database

// Step 1: Import the mysql2 library
// mysql2 is a package that helps Node.js talk to MySQL database
const mysql = require('mysql2');

// Step 2: Create a connection to the MySQL database
// This object contains all the information needed to connect to the database
const connection = mysql.createConnection({
    host: 'localhost',        // Database is running on your computer
    user: 'root',             // Default username in XAMPP
    password: '',             // Default password in XAMPP is empty
    database: 'task_tracker'  // Name of our database
});

// Step 3: Connect to the database
// This actually establishes the connection
connection.connect((error) => {
    // If there's an error, show it
    if (error) {
        console.log('❌ Error connecting to database:', error.message);
        return;
    }
    // If successful, show success message
    console.log('✅ Connected to MySQL database successfully!');
});

// Step 4: Export the connection so other files can use it
// This allows server.js to use this database connection
module.exports = connection;
