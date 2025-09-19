const express = require('express')
const item = express.Router()
const products = require("../models/productmodel")


item.get("/allproducts", async(req, resp) => {
  const alldata = await products.find({})
  resp.json({
    "products" : alldata
  })
})

item.post("/product/add", async (req, resp) => {
  const data = new products(req.body);
   const getdata = await data.save()

  if (getdata) {
    resp.status(200).json(
      {
        message: "successfully POST",
        alluser: data
      }
    )
  }
})






module.exports = item
