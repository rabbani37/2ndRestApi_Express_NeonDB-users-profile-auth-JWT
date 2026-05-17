import bcrypt from "bcryptjs";
import { pool } from "../../db/index_db";
import jwt from "jsonwebtoken"
import config from "../../confign";


const loginUserIntoDB = async (payload: any) => {
    const { email, password } = payload;

    // check if the user exists 
    // compare the password 
    // generate token 

    const userData = await pool.query(`
        SELECT * FROM users WHERE email=$1
        `, [email]);
    const user = userData.rows[0];
    if (!user) throw new Error("user not found!")
    const matchPass = await bcrypt.compare(password, user.password)
    if (!matchPass) throw new Error("invalid Crediantial")

    const jwtPayload = {
        id: user.id,
        name: user.name,
        email: user.email
    }
    const accessToken = jwt.sign(jwtPayload, config.secret as string, { expiresIn: "2d" })
    return { accessToken }
}








export const authService = {
    loginUserIntoDB
}