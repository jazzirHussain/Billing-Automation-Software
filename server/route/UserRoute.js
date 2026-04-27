import { Router } from "express";
import { addGstData, getAllGstins } from "../controller/UserController.js";

const router = Router()

router.post('/addGstDetails', addGstData)

router.get('/getAllGstins', getAllGstins)

export default router