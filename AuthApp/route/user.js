const express = require("express");
const router = express.Router();

const {signup,login} = require("../controller/Auth");
const {auth,IsStudent,IsAdmin} = require("../middlewear/auth")

router.post("/signup",signup);
router.post("/login",login);
router.get("/test",auth,(req,res) => {
    res.json({
        success:true,
        message:"Welcome to the protected account of Tests"
    })
});
router.get("/student",auth,IsStudent,(req,res) =>{
    res.json({
        success:true,
        message:"Welcome to the protected account of Student"
    })
});
router.get("/admin",auth,IsAdmin,(req,res) =>{
    res.json({
        success: true,
        message: "Welcome to the protected account of Admin"
    })
});


module.exports = router;