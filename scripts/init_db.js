import { query } from '../config/db.js';

const createTableQuery = `
    CREATE TABLE IF NOT EXISTS utilisateurs (
        id SERIAL PRIMARY KEY,
        nom VARCHAR(100) NOT NULL,
        prenom VARCHAR(100) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL
    );
`;

async function initDB() {
    try {
        console.log('Attempting to create table "utilisateurs"...');
        await query(createTableQuery);
        console.log('Table "utilisateurs" created or already exists.');
        process.exit(0);
    } catch (err) {
        console.error('Error initializing database:', err);
        process.exit(1);
    }
}

initDB();
