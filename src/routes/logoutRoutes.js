import express from "express"
import logoutCOntroller  from "../controllers/logout"

const router = express.Router

router.route ("/")

    .post(logoutCOntroller.logout);

    export default router

        