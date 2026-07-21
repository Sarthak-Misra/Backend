const express=require("express");
const dotenv=require("dotenv");
const connectDB=require("./config/db");
const bcrypt=require("bcrypt");
const jsonwebtoken=require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const path=require("path");
const userRoutes=require("./routes/userRoutes");

//configure dotenv
dotenv.config();

const PORT=process.env.PORT;
const app=express();

app.set("view engine","ejs");
app.set("views",path.resolve("./views"));

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api",userRoutes);


connectDB();
// app.get("/",(req,res)=>{
//     res.render("userView");
// });

// app.get("/login",(req,res)=>{
//     res.render("userLogin");
// });
app.listen(PORT,()=>{
    console.log(`Server Started ${PORT}`);

});