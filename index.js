const express = require("express")

const bodyParser = require("body-parser")
require("./connection/db")
const cors = require("cors")


const myserver = express()

myserver.use(express.json())
myserver.use(cors(origin = "*"))

// myserver.use(cors({
//   origin: "*", // for testing; later you can restrict this
//   methods: ["GET", "POST", "PUT", "DELETE"],
//   credentials: true
// }));

const users = require("./routes/users.js")
const item = require("./routes/item.js")
const info = require("./routes/info.js")

myserver.use("/user", users)
myserver.use("/item", item)
myserver.use("/info", info)




const port = 8000




myserver.use(bodyParser.json())










myserver.listen(port, (req, resp) => {
  console.log("server started....")

})