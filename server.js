const dns = require('node:dns');
dns.setServers(['8.8.8.8','1.1.1.1']);

const app=require("./src/app")
const ConnectDB=require("./src/db/db")
require("dotenv").config()


ConnectDB()

app.listen(3000,()=> {
    console.log("Server is running on port 3000")
})