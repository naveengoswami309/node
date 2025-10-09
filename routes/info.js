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

info.delete("/deleteinfo/:id", async (req, res) => {
  try {
    const deletedData = await Info.findByIdAndDelete(req.params.id);

    if (!deletedData) {
      return res.status(404).json({ message: "Data not found" });
    }

    res.json({ message: "Data deleted successfully", deletedData });
  } catch (err) {
    res.status(500).json({ message: "Error deleting data", error: err });
  }
});




module.exports = info