import { Pool } from "pg";
import config from "../confign";



// ----create a pool to connect nodejs of express.js to neonDB----
export const pool = new Pool({
    connectionString: config.connection_string
})


// ---- create a table tamplate to connect database ---- 
export const initDB = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users( 
            id SERIAL PRIMARY KEY,
            name VARCHAR(20),
            email VARCHAR(30) UNIQUE NOT NULL,
            password TEXT NOT NULL,
            isActive BOOLEAN DEFAULT true,
            age INT,

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
            )
            `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS profile(
            id SERIAL PRIMARY KEY,
            user_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE,

            bio TEXT,
            address TEXT,
            phone VARCHAR(15),
            gender VARCHAR(10),

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
            )`);


        // await pool.query(`
        //     CREATE TABLE IF NOT EXISTS login(
        //     id SERIAL PRIMARY KEY,
        //     email VARCHAR(30) UNIQUE NOT NULL,
        //     password TEXT NOT NULL
        //     )`);

        console.log(`Database connected successfully...`);

    } catch (error) {
        console.log(error);
    };
}