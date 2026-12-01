const mongoose = require("mongoose");

const likeSchema = new mongoose.Schema({
    post:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Post"//Reference of a post
    },
    user:{
        type:String,
        required:true
    }
})
module.exports = mongoose.model("Like",likeSchema);