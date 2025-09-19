const express = require("express")

const bodyParser = require("body-parser")
require("./connection/db")
const cors = require("cors")


const myserver = express()

myserver.use(express.json())

const users = require("./routes/users.js")
const item = require("./routes/item.js")

myserver.use("/user", users)
myserver.use("/item", item)




const port = 8000

myserver.use(cors(origin = "*"))


myserver.use(bodyParser.json())










myserver.listen(port, (req, resp) => {
  console.log("server started....")

})