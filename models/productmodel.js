const mongoose = require("mongoose")


const productdata = new mongoose.Schema({
    image : String,
    title : String,
    category : String,
    price : Number,
    rating : Number

})

const products = mongoose.model("myproducts" , productdata)



module.exports = products