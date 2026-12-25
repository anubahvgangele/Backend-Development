const express = require("express");
const app = express();
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
var cookieParser = require('cookie-parser')
app.use(cookieParser())

require("dotenv").config();
const PORT = process.env.PORT || 5000;


app.use(express.json());

const dbconnect = require("./config/database");
dbconnect();



const user = require("./route/user");
app.use("/api/v1",user);

app.listen(PORT,() =>{
    console.log("<h1>Port started</h1>")
})
