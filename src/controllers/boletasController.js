const BoletasController ={};
import boletasModel from "../models/boletas.js"



BoletasController.getBoletas=async ( req,res) =>{
const boletas = await
boletasModel.find();
res.json(boletas)
}

BoletasController.insertBoletas= async ( req,res)=>{

    const { customerId,quantity, purchaseDate, total,paymentStatus,transactionId} = req.body
    const newBoletas = new boletasModel ({customerId,quantity, purchaseDate, total,paymentStatus,transactionId})
    await newBoletas.save();
    res.json({message:"tarea saved"})
};

BoletasController.eliminarBoletas =async ( req,res) =>{
await boletasModel.findByIdAndDelete(req.params.id);
res.json({message:"boletas eliminada"})
}

BoletasController.updateBoletas= async(req,res) =>{
    const{ customerId,quantity, purchaseDate, total,paymentStatus,transactionId} = req.body
    await boletasModel.findByIdAndUpdate(req.params.id,{customerId,quantity, purchaseDate, total,paymentStatus,transactionId},
{new:true}
    )
    res.json ({message:"tarea actualizada"})

}

export default BoletasController