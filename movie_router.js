const express = require("express")
const movieRouter = express.Router()
const Movie = require("./movie_model")

movieRouter.post("/add",async(req,res)=>{
    const body = req.body;
    const newMovie = new Movie(body)
    await newMovie.save()
    res.json({message:'movie added successfully'})
})

movieRouter.get("/list",async(req,res)=>{
    const list = await Movie.find()
    res.json(list)
})

module.exports = movieRouter