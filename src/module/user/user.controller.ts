import type { Request, Response } from "express";
import { userService } from "./user.service";



// create user 
const createUser = async (req: Request, res: Response) => {
    // const { name, email, password, age } = req.body;
    try {
        const result = await userService.userCreateIntoDB(req.body)

        res.status(201).json({
            messsage: "User Created Successfully", data: result.rows[0]
        })

    } catch (error: any) {
        res.status(500).json({
            messsage: error.message,
            mainError: error.detail,
            error: error
        })
    }
};

// get all users 
const getAllUsers = async (req: Request, res: Response) => {
    try {
        const result = await userService.userGetAllIntoDB()
        res.status(200).json({ success: true, message: "Successfully get all users", data: result.rows })
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message, error: error })
    }
}


// get a single user 
const getSingleUser = async (req: Request, res: Response) => {
    const id = req.params.id
    try {
        const result = await userService.userGetSingleIntoDb(id)

        if (result.rows.length === 0) {
            res.status(404).json({ success: false, message: "user not found!", data: {} })
        }

        res.status(200).json({ success: true, message: "Successfully get single user", data: result.rows })
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message, error: error })

    }
}



const updateUser = async (req: Request, res: Response) => {
    const id = req.params.id;
    // const { name, password, isactive, age } = req.body;
    try {
        const result = await userService.userUpdate(req.body, id)
        if (result.rows.length === 0) {
            res.status(404).json({ success: false, message: "user not found!", data: {} })
        }
        res.status(200).json({ success: true, message: "Successfully Updated user", data: result.rows })
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message, error: error })

    }
}




const deleteAUser = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const result = await userService.userADelete(id)

        // console.log("delete result:=>", result);
        if (result.rows.length === 0) {
            res.status(404).json({ success: false, message: "user not found!", data: {} })
        }
        res.status(200).json({ success: true, message: "Successfully Delete user", data: {} })
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message, error: error })

    }
}



export const userController = {
    createUser,
    getAllUsers,
    getSingleUser,
    updateUser,
    deleteAUser
}