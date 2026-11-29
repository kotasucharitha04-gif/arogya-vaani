const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const db = new sqlite3.Database(path.join(__dirname,'../data/arogya.db'));
db.serialize(()=>{
  db.run(`CREATE TABLE IF NOT EXISTS appointments(id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, phone TEXT, doctor TEXT, date TEXT, time TEXT)`);
  db.run(`CREATE TABLE IF NOT EXISTS reminders(id INTEGER PRIMARY KEY AUTOINCREMENT, tablet TEXT, time TEXT, dose TEXT)`);
});
module.exports = db;
