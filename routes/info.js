const express = require("express")
const info = express.Router()
const Info = require("../models/infomodel")

info.post("/addinfo", async (req, resp) => {
    const myinfo = new Info(req.body)
    const savedata = await myinfo.save()

    if (savedata) {
      resp.status(200).json(
        {
          message: "successfully info added",
          allinfo: myinfo
        }
      )
    }
})

info.get("/allinfo",   async (req, resp) => {
    const info = await Info.find({})
    resp.json(info)
  }
)

module.exports = info