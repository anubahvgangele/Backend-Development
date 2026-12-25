const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.auth = (req, res, next) => {
    try {
        // Step 1: Get token from request body
        const token = req.cookies?.token || req.body?.token || req.header("Authorization")?.replace("Bearer","");
        

        // Step 2: Check if token exists
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token missing"
            });
        }

        // Step 3: Verify JWT token
        const decode = jwt.verify(token, process.env.SECRET);

        // Step 4: Store decoded data in request
        req.user = decode;
        console.log(decode);
        // Step 5: Move to next middleware/controller
        next();

    } catch (err) {
        return res.status(401).json({
            success: false,
            message: "Token is invalid or expired"
        });
    }
};

exports.IsStudent = (req,res,next) => {
    try{
        if(req.user.role !== "student"){
            return res.status(401).json({
                success:false,
                message:"This is a protected route for student"
            })
        }
        next();
    }
    catch{
        return res.status(500).json({
            success:false,
            message:"User Role is not matching"
        })
    }
}

exports.IsAdmin = (req,res,next) => {
    try{
        if(req.user.role !== "Admin"){
            return req.status(401).json({
                success:false,
                message:"This is a protected route for Admin"
            })
        }
        next();
    }
    catch{
        return res.status(500).json({
            success:false,
            message:"User Role is not matching"
        })
    }
}