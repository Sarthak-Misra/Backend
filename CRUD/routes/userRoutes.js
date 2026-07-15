const express=require("express");
const router=express.Router();
const {
    createUser,
    readUser,
    updateUser,
    deleteUser
}=require("../controller/userController");

//CREATE
router.post("/users",createUser);

//READ
router.get("/users",readUser);

//UPDATE
router.put("/users/:id",updateUser);

//DELETE
router.delete("/users/:id",deleteUser);







module.exports=router;
