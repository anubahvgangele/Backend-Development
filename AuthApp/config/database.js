const mongoose = require("mongoose");

require("dotenv").config();

const dbConnect = async () =>{
    await mongoose.connect(process.env.DATABASE_URL)
    .then(() => { console.log("Database Connect Successfully")})
    .catch((err) =>{
        console.error(err);
        console.log("database connection faild");
    }
    )
}
module.exports = dbConnect;