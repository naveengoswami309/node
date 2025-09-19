const mongoose = require("mongoose")


const Usermodel = new mongoose.Schema({
    Username : String,
    Password : String
})



const User = mongoose.model("frontendusers" , Usermodel )


module.exports = User