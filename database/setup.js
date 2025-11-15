// Import the sqlite3 package
const sqlite3 = require('sqlite3').verbose();

//create + connect db file
const db = new sqlite3.Database('./database/university.db');
console.log('connected to sqlite database');

//Define courses table
db.run(`
    CREATE TABLE courses(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    courseCode TEXT,
    title TEXT,
    credits INTEGER,
    description TEXT,
    semester TEXT
    )
`);
console.log('database created');