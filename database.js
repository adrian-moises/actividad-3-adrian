import mongoose from "mongoose";
mongoose.connect("mongodb://adrian:ch1Das20@ac-kuqm8rn-shard-00-00.a0zbpvb.mongodb.net:27017,ac-kuqm8rn-shard-00-01.a0zbpvb.mongodb.net:27017,ac-kuqm8rn-shard-00-02.a0zbpvb.mongodb.net:27017/?ssl=true&replicaSet=atlas-f55d5v-shard-0&authSource=admin&appName=ClusterPersonal")    
const connection = mongoose.connection;

connection.once("open",()=>{
    console.log("DB is connected")
})
connection.on("disconnected", (error)=>{
    console.log("DB is disconnected")
})
