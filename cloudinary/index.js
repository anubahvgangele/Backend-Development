
// Express framework ko import kar rahe hain
const express = require("express");

// Express application create kar rahe hain
const app = express();
const dns = require("node:dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

require("dotenv").config();

// Server ka port define kar rahe hain
// Agar environment variable mein PORT nahi hai toh 3000 use hoga
const PORT = process.env.PORT || 3000;

// Incoming JSON data ko parse karne ke liye middleware
app.use(express.json());

// File upload ke liye middleware configure karna
const fileUpload = require("express-fileupload");

// File upload middleware ko application mein use karna
app.use(fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/"
}));


// Database connection file ko import kar rahe hain
const { dbconnect } = require("./config/database");

// Database se connection establish kar rahe hain
dbconnect();


// Cloudinary configuration file ko import kar rahe hain
const  Cloudinary = require("./config/cloudinary");

// Cloudinary se connection establish kar rahe hain
Cloudinary.cloudinaryConnect();


// File upload routes ko import kar rahe hain
const Upload = require("./route/fileUpload");

// File upload routes ko application ke saath connect kar rahe hain
app.use("/api/v1/Upload", Upload);

app.listen(PORT,() => {
        console.log(`App is running at port ${PORT}`)
})