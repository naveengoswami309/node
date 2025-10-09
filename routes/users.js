const express = require("express")
const users = express.Router()
const User = require("../models/usersmodel")
const authMiddleware = require("../middleware/auth")



users.post("/addusers", async (req, resp) => {
  const myuser = new User(req.body)
  const savedata = await myuser.save()

  if (savedata) {
    resp.status(200).json(
      {
        message: "successfully user signup",
        alluser: myuser
      }
    )
  }
})


users.get("/alluser",   async (req, resp) => {
  const users = await User.find({})
  resp.json(users)
})

users.delete("/deleteuser/:id", async(req , resp)=>{
  const deleteuser = await User.findByIdAndDelete(req.params.id)
  resp.json({
    message : "user delete",
    
    
  })
})






module.exports = users

