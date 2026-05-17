import bcrypt from "bcryptjs";
import { pool } from "../../db/index_db";
import type { IUser } from "./user.interface";

const userCreateIntoDB = async (palyload: IUser) => {
    const { name, email, password, age } = palyload;
    const hashPassword = await bcrypt.hash(password, 10)

    // console.log(hashPassword);

    const result = await pool.query(`
        INSERT INTO users (name, email, password, age)
        VALUES  ($1, $2, $3, $4) RETURNING *
        `, [name, email, hashPassword, age]);

    delete result.rows[0].password
    return result;
};


const userGetAllIntoDB = async () => {
    const result = await pool.query(`
            SELECT * FROM users
            `)
    return result;
}



const userGetSingleIntoDb = async (id: any) => {
    const result = await pool.query(`
        SELECT * FROM users WHERE id = $1
        `, [id]);
    return result;
}



const userUpdate = async (palyload: IUser, id: any) => {
    const { name, password, isactive, age } = palyload
    const result = await pool.query(`
        UPDATE users SET 
        name=COALESCE($1, name),
        password=COALESCE($2,password), 
        isactive=COALESCE($3,isactive),
        age=COALESCE($4,age)

        WHERE id=$5 
        
        RETURNING *
        `, [name, password, isactive, age, id]);
    return result;
}



const userADelete = async (id: any) => {
    const result = await pool.query(`
            DELETE FROM users
            WHERE id=$1

            RETURNING *
            `, [id]);
    return result;
}






export const userService = {
    userCreateIntoDB,
    userGetAllIntoDB,
    userGetSingleIntoDb,
    userUpdate,
    userADelete
}