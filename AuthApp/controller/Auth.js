const bcrypt = require("bcrypt");
const User = require("../model/User");
const jwt = require("jsonwebtoken");

require("dotenv").config();

exports.signup = async (req,res) =>{
    try{
        const {name,password,email,roles} = req.body;
        const existingUser = await User.findOne({email});

        if(existingUser){
            return res.status(400).json({
                success:false,
                message:"User already Exist"
            })

        
        }
       

        const passwordBcrypt = await bcrypt.hash(password,10);
        const user = await User.create({name,password:passwordBcrypt,email,roles});
        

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

//Login Controller

exports.login = async (req, res) => {
    try {
        // Step 1: Get email and password from request body
        const { email, password } = req.body;

        // Step 2: Validate user input
        // Check whether email and password are provided or not
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please enter both email and password"
            });
        }

        // Step 3: Find user in database using email
        const user = await User.findOne({ email });
        

        // If user does not exist, return error response
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User does not exist"
            });
        }
        

        // Step 4: Compare entered password with hashed password
        // bcrypt.compare() returns true or false
        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        // If password does not match, return error
        if (!isPasswordCorrect) {
            
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }
      
        // Step 5: Create payload for JWT token
        // Payload contains user information
        const payload = {
            name: user.name,
            id: user._id,
            role: user.roles
        };

        // Step 6: Generate JWT token using payload and secret key
        // Token will expire after 2 hours
        const token = jwt.sign(
            payload,
            process.env.SECRET,
            {
                expiresIn: "2h"
            }
        );

        // Step 7: Remove password from user object
        // We don't want to send the user's password in response
        const userObject = user.toObject();
        userObject.password = undefined;
        userObject.token = token;
       
        // Step 8: Configure cookie options
        const options = {
            expires: new Date(
                Date.now() + 3 * 24 * 60 * 60 * 1000
            ),
            httpOnly: true, // Prevent JavaScript from accessing cookie
            
        };

        // Step 9: Store JWT token inside browser cookie
        // Send success response along with token and user details
        
        return res.cookie("AnubhavCookies", token, options)
            .status(200)
            .json({
                success: true,
                token,
                userObject,
                message: "Login successful"
            });

    } catch (err) {

        // Step 10: Handle unexpected errors
        console.error(err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};
