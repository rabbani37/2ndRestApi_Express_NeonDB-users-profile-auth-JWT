import type { Request, Response } from "express";
import { profileService } from "./profile.service";
import { constants } from "node:buffer";
import { pool } from "../../db/index_db";




const createAProfile = async (req: Request, res: Response) => {
    try {
        const result = await profileService.createProfileIntoDB(req.body);
        res.status(201).json({ success: true, message: "Successfully create a profile", data: result.rows[0] })
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message, error: error })
    }
};




const getAllProfileData = async (req: Request, res: Response) => {
    try {
        const result = await profileService.getProfileIntoDB()
        res.status(200).json({ success: true, message: "Successfully Get All profile Data", data: result.rows })
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message, error: error })
    }
};




const getSingleProfileData = async (req: Request, res: Response) => {
    const { id } = req.params
    try {
        const result = await profileService.getSingleProfileIntoDB(id);
        if (result.rows.length === 0) {
            res.status(404).json({ success: false, message: "user not found!", data: {} })
        }
        res.status(200).json({ success: true, message: "Successfully Get All profile Data", data: result.rows })
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message, error: error })
    }
};




const updateSingleProfileData = async (req: Request, res: Response) => {
    const { id } = req.params
    try {
        const result = await profileService.updateSingleProfileIntoDB(req.body, id)

        if (result.rows.length === 0) {
            res.status(404).json({ success: false, message: "user not found!", })
        }
        res.status(200).json({ success: true, message: "Successfully Updated profile ", data: result.rows[0] })
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message, error: error })
    }
};;

const deleteSingleProfileData = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const result = await profileService.deleteSingleProfileData(id)
        if (result.rows.length === 0) {
            res.status(404).json({ success: false, message: "user not found!", })
        }
        res.status(200).json({ success: true, message: `Successfully Deleted this user_id:${result.rows[0].user_id} user `}, )
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message, error: error })
    }
}




export const profileController = {
    createAProfile,
    getAllProfileData,
    getSingleProfileData,
    updateSingleProfileData,
    deleteSingleProfileData
}