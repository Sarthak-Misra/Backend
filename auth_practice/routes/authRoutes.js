const express=require("express");
const router=express.Router();
const{userPass,userCheck}=require("../controller/authController");


router.post("/",userPass);

router.get("/check",userCheck);




module.exports=router;