 import express from "express"
 import BoletasController from "../controllers/boletasController.js"
import { validateAutchCookie } from "../middlewares/authMiddleware.js"
 
 const router = express.Router()
 
 router.route ("/")
 .get(validateAutchCookie(["user"]),BoletasController.getBoletas)
 .post(validateAutchCookie(["user"]), BoletasController.insertBoletas)

 router.route("/:id")
 .put (validateAutchCookie(["user"]), BoletasController.updateBoletas)
 .delete(validateAutchCookie(["user"]), BoletasController.eliminarBoletas)

 export default router