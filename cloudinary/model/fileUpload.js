const mongoose = require("mongoose");

const fileUpload = mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    email:{
        type:String,
        require:true
    },
    imageUrl:{
        type:String
    },
    tags:{
        type:String
    }
})

const File = mongoose.model("File",fileUpload);
module.exports = File;