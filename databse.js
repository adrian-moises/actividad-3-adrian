import mongoose from "mongoose";
mongoose.connect("")
const connection = mongoose.connection;

connection.once("open",()=>{
    console.log("DB is connected")
})
connection.on("disconnected", (error)=>{
    console.log("DB is disconnected")
})
