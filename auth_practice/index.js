const express=require("express");
const dotenv=require("dotenv");
const connectDB=require("./config/db");
const authRoutes = require("./routes/authRoutes");
const cookieParser=require("cookie-parser");

//load env
dotenv.config();

PORT=process.env.PORT;

const app=express();
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", authRoutes);

connectDB();

// app.post("/",(req,res)=>{
//     const{password}=req.body;
//     bcrypt.genSalt(10, function(err, salt) {
//     bcrypt.hash(password, salt, async function(err, hash) {
//         // Store hash in your password DB.
        
//         const user = await userModel.create({
//             password:hash
//         });
//         res.send("User created successfully");

//     });
// });
// });

// app.get("/home",(req,res)=>{
//     res.cookie("name" ,"sarthak");
//     console.log(req.cookies);
//     res.send("home page");
// });

// app.get("/about",(req,res)=>{
//     res.send("about page");
// });



app.listen(PORT,()=>{
    console.log(`Server Started at PORT ${PORT}`);
});