import express from "express"
import loginRoutes from "./src/routes/LoginRoutes.js"
import registerRoutes from "./src/routes/RegisterRoutes.js";
import BoletasRoutes from "./src/routes/BoletasRoutes.js";
import cookieParser from "cookie-parser"
import cors from "cors";

const app = express()

app.use (cors({
    origin:[ "http://localhost:5173","http://localhost:5174"],
    Credential :true 
}))
app.use(cookieParser());
app.use(express.json());

app.use ("/api/login",loginRoutes);
app.use ("/api/register",registerRoutes);
app.use ("/api/boletas",BoletasRoutes);


export default app;