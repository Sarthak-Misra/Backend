const express=require("express");
const connectDB=require("./config/db");
const urlRoutes=require("./routes/urlRoutes");
const app=express();

app.use(express.json());
connectDB();
app.use("/api",urlRoutes);

const PORT=5000;

app.get("/",(req,res)=>{
    res.send("HOME page");
});

app.listen(PORT,()=>{
    console.log(`Server Started at ${PORT}`);
});