const userModel=require("../model/authModel");
const bcrypt=require("bcrypt");


const userPass=async (req,res)=>{
    const{name,password}=req.body;
    bcrypt.genSalt(10, function(err, salt) {
    bcrypt.hash(password, salt, async function(err, hash) {
        // Store hash in your password DB.
        
        const user = await userModel.create({
            name,
            password:hash
        });
        res.send("User created successfully");

    });
});
};

const userCheck=(req,res)=>{bcrypt.compare("sarthak12", "$2b$10$MsZqu.2CDxps08gO0cntduOJy5AQjOmHTQIrM62IHvWYsNbyo4laC", function(err, result) { 
    res.json(result)  })};


module.exports= {userPass,userCheck};