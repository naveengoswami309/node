const mongoose = require("mongoose")

const Infomodel = new mongoose.Schema({
    Username : String,
    Email : String,
    Phone : Number
})

const Info = mongoose.model("info" , Infomodel)

module.exports = Info