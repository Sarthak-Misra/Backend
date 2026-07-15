const express=require("express");
const connectDB=require("./config/db");
const routes=require("./routes/userRoutes");


const app=express();
const PORT=1000;

app.use(express.json());
//connect mongoDB
connectDB();
app.use("/api",routes);

app.get("/",(req,res)=>{
    res.send("Home Page");
});

app.post("/about",(req,res)=>{
    res.send("About Page");
});


app.listen(PORT,()=>{
    console.log("server started");
});