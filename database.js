"use strict";
const { DatabaseSync } = require("node:sqlite");
const fs = require("node:fs");
const path = require("node:path");
const dataDir = process.env.FITNOVA_DATA_DIR || path.join(__dirname,"data");
fs.mkdirSync(dataDir,{recursive:true});
const db = new DatabaseSync(path.join(dataDir,"fitnova.sqlite"));
db.exec("PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;");
db.exec(`
CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT NOT NULL,email TEXT NOT NULL UNIQUE,password_hash TEXT NOT NULL,created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS profiles (user_id INTEGER PRIMARY KEY,age INTEGER,goal TEXT DEFAULT 'General fitness',activity_level TEXT DEFAULT 'Moderate',height_cm REAL,start_weight REAL,current_weight REAL,target_weight REAL,diet_preference TEXT DEFAULT 'No preference',FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE);
CREATE TABLE IF NOT EXISTS workout_logs (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,title TEXT NOT NULL,duration INTEGER NOT NULL,calories_burned REAL DEFAULT 0,date TEXT NOT NULL,created_at TEXT DEFAULT CURRENT_TIMESTAMP,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE);
CREATE TABLE IF NOT EXISTS meals (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,name TEXT NOT NULL,meal_type TEXT NOT NULL,calories REAL NOT NULL DEFAULT 0,protein REAL DEFAULT 0,date TEXT NOT NULL,created_at TEXT DEFAULT CURRENT_TIMESTAMP,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE);
CREATE TABLE IF NOT EXISTS progress (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,weight REAL NOT NULL,water_liters REAL DEFAULT 0,note TEXT DEFAULT '',date TEXT NOT NULL,created_at TEXT DEFAULT CURRENT_TIMESTAMP,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE);
CREATE TABLE IF NOT EXISTS coach_profiles (user_id INTEGER PRIMARY KEY,gender TEXT,experience TEXT,location TEXT,equipment TEXT,minutes INTEGER,days INTEGER,limitations TEXT,allergies TEXT,completed INTEGER DEFAULT 0,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE);
CREATE TABLE IF NOT EXISTS fitness_sessions (token_hash TEXT PRIMARY KEY,user_id INTEGER NOT NULL,expires INTEGER NOT NULL,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE);
CREATE TABLE IF NOT EXISTS coaching_checkins (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,date TEXT NOT NULL,energy TEXT NOT NULL,effort TEXT NOT NULL,note TEXT DEFAULT '',FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE);
`);
module.exports=db;
