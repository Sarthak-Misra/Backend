const express=require("express");
const router=express.Router();
const {createUser,userShow}=require("../controller/userController");
const {authUser}=require("../middleware/userMiddleware");

router.post("/register",createUser);
router.post("/login",userShow);


router.get("/register",(req,res)=>{
    res.render("userView");
});

router.get("/login",(req,res)=>{
    res.render("userLogin");
});

router.get("/profile",authUser,(req, res) => {
    res.json({
        message: "Welcome to Profile Page",
        email:req.user.email
    });
});


module.exports=router;