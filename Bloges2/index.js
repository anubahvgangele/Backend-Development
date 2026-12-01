
const express = require('express');
const app = express();

require("dotenv").config();

app.use(express.json());

// Import routes
const blog = require('./route/blog');

// Port configuration
const PORT = process.env.PORT || 5000;

// Routes
app.use("/api/v1", blog);

// Database connection
const dbConnect = require("./config/database");
dbConnect();

// Start server
app.listen(PORT, () => {
    console.log(`Server has started at port ${PORT}`);
});

app.get('/',(req,res) => {
    res.send(`<h1>This is my home page</h1>`)
})