import { Schema, model } from "mongoose";

const userSchema = new Schema({

    email :{ type : String},
    password:{ type : String},
    isVerified:{ type : Boolean},
    loginAttempts:{ type : Number},
    timeOut:{ type : Date}

},{
timestamps : true,
strict:false
})

export default model ("user", userSchema)