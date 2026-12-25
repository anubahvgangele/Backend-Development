require("dotenv").config()
const cloudinary = require("cloudinary").v2;

exports.cloudinaryConnect = () => {
   try{
    cloudinary.config({
        api_key:process.env.API_KEY,
        api_secret:process.env.API_SECRET,
        cloud_name:process.env.CLOUD_NAME
    })
   }
   catch(err){
    console.log("Cloudinary connection failed");
    console.log(err.message);
   }
}