import bcrypt from "bcryptjs";
import  JsonWebToken from "jsonwebtoken";
import { config } from "../../config.js";
import userModel from "../models/user.js"
import { access } from "node:fs";
import { error } from "node:console";

const loginController ={};

loginController.login = async (req,res) =>{

    try{ const {email,password} = req.body;

const userFound = await
userModel.FindOne({email});

if (!userFound){

    return res.status(400).json ({message :"user not found "})
}

if (userFound.timeOut && userFound.timeOut > Date.now ){
    return res.status (403).json ({message :"blocked account"})
}
const isMatch = await bcrypt.compare(password,userFound.password);

if(!isMatch){

userFound.loginAttemps =( userFound.loginAttemps || 0) +1

if (userFound.loginAttemps >= 5){
    userFound.timeOut= Date.now() + 5*60*1000
    userFound.loginAttemps = 0
    await userFound.save();
    return res.status(403).json({message:"blocked account for many attemps "});
}
    await userFound. save()
    return res.status (401).json({message:"wrong password"})
}
    userFound.loginAttemps;
    userFound.timeOut = null;
    await userFound.save();

    const token = JsonWebToken.sign (
       { id:userFound._id,userType:"user"},
        config.JWT.secret,
        {expiresIn : "30d"}
    )
    res.cookie("authCookie", token );

    return res.status(200).json({message:"login succesfully", accessToken: token})

}catch(error){
    console.log ("error"+error)
    return res.status(500).json({message:"internal server error"});
}
}
export default loginController