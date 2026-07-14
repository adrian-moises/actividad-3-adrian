import express from "express"
import wompiController from "../controllers/wompiController.js"

const router = express.Router()

router.route ("/token").post(wompiController.register)


router.route ("/paymenTest").post(wompiController.paymenTest)

router.route ("/payment3Ds").post(wompiController.register)

export default router