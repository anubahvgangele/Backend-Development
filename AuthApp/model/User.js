const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        require:true,
        trim:true
    },
    password:{
        type:String,
        require:true
    },
    roles:{
        type:String,
        enum:['Admin','student','visiter']
    }

});
module.exports =  mongoose.model("user",userSchema);