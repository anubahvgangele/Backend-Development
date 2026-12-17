const bcrypt = require("bcrypt");
const User = require("../model/User");

exports.signup = async (req,res) =>{
    try{
        const {name,password,email,roles} = req.body;
        const existingUser = await User.findOne({email});

        if(existingUser){
            return res.status(400).json({
                success:false,
                messgae:"User already Exist"
            })

        
        }
        const passwordBcrypt = await bcrypt.hash(password,10);
        const user = await User.create({name,password:passwordBcrypt,email,roles})

        res.status(200).json({
            success:true,
            message:"Database created successfully",
            data:user
        })
    }
    catch(err){
        console.log("Database not created");
        res.status(500).json({
            success:false,
            data:"internal server error",
            message:err.message,

        })
    }
}