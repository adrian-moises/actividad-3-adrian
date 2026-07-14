import { Schema,model  } from "mongoose";

const BoletasSchema = new Schema({

     customerId:{ type : String},
    quantity:{ type : Number},
    purchaseDate:{ type : "date"},
    total:{ type : Number},
    paymentStatus:{ type : String},
    transactionId:{ type : String},

},{
timestamps : true ,
strict : false
})
export default model ("Boletas", BoletasSchema)