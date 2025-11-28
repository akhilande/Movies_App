const mongoose = require("mongoose")

const movieSchema = new mongoose.Schema({
    title:{type:String},
    lead:{type:String},
    director:{type:String},
    year:{type:Number}
})

const Movie = mongoose.model("movie",movieSchema)

module.exports = Movie