import nodemailer from "nodemailer"
import crypto from "crypto";
import  JsonWebToken  from "jsonwebtoken";
import bcryptjs from "bcryptjs" ;
import userModel from "../models/user.js"
import { config } from "../../config.js";
import { text } from "body-parser";

const registerController={};

registerController.register= async(req,res)=>{

    try { 
        const{ name,email,password}=req.body;
        const existsUser = await 
        userModel.findOneAndDelete({email});
        if(existsUser){
            return res.status(400).json({message:"user alredyexists"});
        }
        const passwordHashed = 
        await bcryptjs.hash(password,10);

        const randomCode = 
        crypto.randomByte(3).toString("hex");

        const token = JsonWebToken.sign(


           { randomCode , name , email , password:passwordHashed},
           config.JWT.secret,
           {expiresIn:"15m"}
        )
        res.cookie("registrationCookie", token, {mazAge :"15*60*1000"})
        


        const transporter = nodemailer. createTransport({
            service:"gmail",
            auth:{
                user: config.email.user_email,
                pass: config.email.user_password,
            }
        })

        const mailOptions ={
            From : config.email.user_email,
            to: email,
            subject :"verificacion cuenta",
            text:"para verificuar tu cuenta ocupa este code"+ randomCode + " expira en 15 minutos :(((((((("
        }
        transporter.sendMail( mailOptions ,(error,info) =>{

        if(error){

            console.log("error"+erro);
            return res.status(500).json({message :" error en enviar el email"});
        }
     return res.status(200).json({message :"email enviado"});   
    });


}catch(error){
    console.log("error"+error);
    return res.status(500).json ({message:"internal server error"});
}
};

registerController.verifyCode= async(req,res) =>{

try { 

const {verificationCodeRequest} = req.body

const token = req.cookies.registrationCookie;

const decoded = JsonWebToken.verify(token , config.JWT.secret);

const {randomCode :storedCOde, name , email , password} = decoded

if( verificationCodeRequest !== storedCOde){
    return res.status(400),json({message:"invalid code"})
}
const newUser = userModel({
name,
email,
password,
isVerified: true,
})

await newUser.save()

res.clearCookie ("registrationCookie");

return res.status(200).json({message:"user registrado"})
}catch(error){


console.log ("error"+ error)

return res.status(500).json({message:"internal server error"})
}
}

export default registerController;
