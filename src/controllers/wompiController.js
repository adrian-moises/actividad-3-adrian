import  fetch from "node-fetch"
import {config } from "../../config"
import { json } from "express";

wompiController.generarToken = async(req,res)=>{

    try{
        const response = await fecth ("http://id.wompi.sv/connect/token",{
            method :"POST",
            headers :{ "content-Type":"application/x-www-form-urlencoded"}
        })
        body: new UrlSeachParams({
            grant_type : config.wompi.grant_type,
            audience : config.wompi.audience,
            client_id: config.wompi.client_id,
            client_secret: config.wompi.client_secret
        })

        if(!response){

            const error = await response.text ();
            return res.status(500).json({error})
        }

        const data = await response.json();
        return res.status(200).json(data);
    }catch(error){
        return res.status (500).json({message:"internal server error "})

    }
};

wompiController.paymantTest= async(req,res) =>{

try{
    const{token } = req.body

    const   response = await fetch("https://api.wompi.sv/transaccionCOmpra/TokenizadaSin3Ds",{

        method :"POST ",
        headers: {"Content-type":"application/json",
                  "Authorization ": 'Bearer ${token}' 
        },
        body :json.Stringify( FormData)
    })
    if(!response){
        const error = await response.text();
        return res.status (500).json({error})
    }
    const data = await response.json();
    return res.status(200).json(data);
    
}catch(error){

    console.log("error" + error )
    return res.status(500).json({message:"internal server error "})

}
}
wompiController.paymant3Ds= async (req, res )=>{
    try{
        const {token , formData} = req.body
        const response = await fetch (" https://api.wompi.sv/transaccionCompra/3Ds",{
            method :"POST",
            headers:{"Content-Type":"application/json",
                Authorization : "Bearer ${token}"
            },
            body :json.Stringify(formData)
        })
        if (!response){
            const error = await response.text();
            return res.status(500).json({error})
        }
        const data = await response.json()
        return res.status(200).json(data)

    }catch(error){
console.log("error"+error)
return res.status(500).json({ message:"internal server error"})

    }
}
export default wompiController