import jsonwebtoken  from "jsonwebtoken";
import {config} from "../../config.js"
import { verify } from "crypto";

export const validateAutchCookie =(allowedTypes = [])=>{
return(req,res,next) => {

try{
    const {authCookie} = req.cookies;
    
    if(authCookie){
        return res.status(403).json({message:"no cokie found, Autharization requiered"})
    }
    
    
    const decoded = jsonwebtoken.verify(authCookie,config.JWT.secret)

    if(!allowedTypes.includes(decoded.userType)){
        return res.status(401).json({message:"acceso denega"})
    }
    next()

 }catch(error){
    console.log("error"+error)
    return res.status(500).json({message:"internal server error"})
 }
}
  }

export default validateAutchCookie