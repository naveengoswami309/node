const mongoose = require("mongoose")
const Mongourl = "mongodb+srv://naveengoswami309_db_user:DIoEWjXHZj173CU5@cluster0.jxmrl5b.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"


mongoose.connect(Mongourl, {

}).then(()=>{
    console.log("success")
}).catch(()=>{
    console.log("error")
})