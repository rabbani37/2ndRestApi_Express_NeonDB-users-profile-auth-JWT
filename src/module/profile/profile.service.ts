import { error } from "node:console";
import { pool } from "../../db/index_db"
import type { IProfile } from "./profile.interface";





const createProfileIntoDB = async (palyload: IProfile) => {
    const { user_id, bio, address, phone, gender } = palyload;

    const user = await pool.query(`
        SELECT * FROM users WHERE id =$1
        `, [user_id])

    if (user.rows.length === 0) {
        throw new Error("User not exisis!")
    }
    const result = await pool.query(`
        INSERT INTO profile (user_id,bio,address,phone,gender) VALUES($1,$2,$3,$4,$5)

        RETURNING *
        `, [user_id, bio, address, phone, gender]);
    return result
};;

const getProfileIntoDB = async () => {
    const result = await pool.query(`
        SELECT * FROM profile 
        `);
    return result;
};;

const getSingleProfileIntoDB = async (id: any) => {
    const result = await pool.query(`
        SELECT * FROM profile WHERE id = $1
        `, [id]);
    return result;
};;

const updateSingleProfileIntoDB = async (payload: IProfile, id: any) => {
    const { bio, address, phone, gender } = payload;

    const result = await pool.query(`
        UPDATE profile SET 
        bio = COALESCE ($1,bio),
        address = COALESCE ($2,address),
        phone = COALESCE ($3,phone),
        gender = COALESCE ($4,gender)

        WHERE id = $5
        RETURNING *
        `, [bio, address, phone, gender, id]);
    return result;
};;

const deleteSingleProfileData = async (id: any) => {
    const result = await pool.query(`
        DELETE FROM profile WHERE id = $1

        RETURNING *
        `, [id]);
    return result;
};;





export const profileService = {
    createProfileIntoDB,
    getProfileIntoDB,
    getSingleProfileIntoDB,
    updateSingleProfileIntoDB,
    deleteSingleProfileData
}