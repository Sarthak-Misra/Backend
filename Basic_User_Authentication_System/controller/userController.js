const model=require("../model/userModel");
const bcrypt=require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv=require("dotenv");

//env configure
dotenv.config();

const createUser= (req,res)=>{
    const{name,email,password}=req.body;
    bcrypt.genSalt(10, function(err, salt) {
    bcrypt.hash(password, salt, async function(err, hash) {
        // Store hash in your password DB.
         const cu=await model.create({
            name,
            email,
            password:hash});
         res.status(200).json({
         message:"User created successfully",
         info:cu
    });
    });
});
   

};


const userShow = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const ru = await model.findOne({ email });

        // Check if user exists
        if (!ru) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Compare password
        const result = await bcrypt.compare(password, ru.password);

        // Check password
        if (!result) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }
        const token = jwt.sign(
    {
        id: ru._id,
        email: ru.email
    },
    process.env.JWT_SECRET,
    {
        expiresIn: "1d"
    }
);
res.cookie("token", token);

        // Login successful
        res.status(200).json({
            message: "Login successful",
            info: {
                name:ru.name,
                email:ru.email

            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Login unsuccessful",
            error: error.message
    
        });
    }
};

module.exports={createUser,userShow};