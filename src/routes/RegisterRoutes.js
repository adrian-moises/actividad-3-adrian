import express from "express"
import registerController from "../controllers/RegisterController.js"

const router = express.Router()

router.route ("/").post(registerController.register)

export default router