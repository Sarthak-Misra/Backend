const express=require("express");
const router=express.Router();
const {
    createURL,
    readURL
}=require("../controller/urlController");

//create short url
router.post("/url",createURL);

//read data from that url to show results
router.get("/url/:id",readURL);






module.exports=router;