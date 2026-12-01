const mongoose = require('mongoose');
require('dotenv').config();

const dbConnect = () => {
    mongoose.connect(process.env.DATABASE_URL)
    .then(() => { console.log("Database connected")})
    .catch((err) => { 
        console.error(err.message)
        console.log("database has been not connected");
        process.exit(1);
    })
}
module.exports = dbConnect; 