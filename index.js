const { log } = require("console")
const express = require("express")
const app = express()
const mongoose = require("mongoose")
const cors=require("cors")
const movieRouter = require("./movie_router")
app.use(express.json())
app.use(cors())

mongoose.connect("mongodb://localhost:27017/MV_DB").then(async()=>{
    console.log("Mongo Connected Successfully")
}).catch((err)=>{
    console.log("Error Connecting Mongo")
})
app.use("/movies",movieRouter)
app.listen(3001,()=>{
    console.log("server running on http://localhost:3001");
    
})