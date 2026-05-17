import { Router } from "express"
import { profileController } from "./profile.controller";


const router = Router()



// === Profile Related Route ===
router.post("/", profileController.createAProfile)
router.get("/",profileController.getAllProfileData)
router.get("/:id",profileController.getSingleProfileData)
router.put("/:id",profileController.updateSingleProfileData)
router.delete("/:id",profileController.deleteSingleProfileData)






export const profileRoute = router;