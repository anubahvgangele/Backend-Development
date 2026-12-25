const mongoose = require("mongoose");

require("dotenv").config();

exports.dbconnect = async () =>{
    await mongoose.connect(process.env.MONGODB_URL)
    .then(() =>{
        console.log("Database has connected");
        console.log(mongoose.connection.name);
    })
    .catch((err) => {
        console.log(err.message);
        console.log("database connection has faild");})
}