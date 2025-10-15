import sql from "better-sqlite3";

const db = sql("database.db");

db.prepare(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        first_name TEXT NOT NULL,
        last_name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL
    )
    `).run();


/*db.prepare(`
    Insert into users (first_name, last_name, email) values ('John', 'Doe', 'iKd6W@example.com')
    `).run();*/



export const getUser = (id) => db.prepare(`SELECT * FROM users WHERE id = ${id}`).get();
export const getAllUsers = () => db.prepare(`SELECT * FROM users`).all();
export const addUser = (first_name, last_name, email) => db.prepare(`INSERT INTO users (first_name, last_name, email) VALUES (?, ?, ?)`, first_name, last_name, email).run();
export const putUser = (id, first_name, last_name, email) => db.prepare(`UPDATE users SET first_name = ?, last_name = ?, email = ? WHERE id = ?`, first_name, last_name, email, id).run();
export const deleteUser = (id) => db.prepare(`DELETE FROM users WHERE id = ?`, id).run();




export default db;

