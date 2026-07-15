const User=require("../model/userModel");


//create user
const createUser=async (req,res)=>{
    const { name, age, email } = req.body;
    let cu=await User.create({name,age,email});
    res.status(201).json({
        message:"User Created Successfully",
        info:cu
    
    
    });

};


//read user
const readUser=async (req,res)=>{
    const ru=await User.find();
    res.status(200).json({
        message:"Users Fetched Successfully",
        info:ru
});


};

//update user
const updateUser=async (req,res)=>{
    const { name, age, email } = req.body;
    const id = req.params.id;
    const uu=await User.findByIdAndUpdate(
        id,
        {name,age,email},
        {new:true} //return the updated document after the update is complete
        //by default mongoose return old document i.e before updatation so to show new updated document we use (new:true)
    );
    res.status(200).json({
        message:"User Updated Successfully",
        info:uu
    });


};

//delete user
const deleteUser=async (req,res)=>{
    const id = req.params.id;
    const du=await User.findByIdAndDelete(
        id
    )
    res.status(200).json({
        message:"User Deleted Successfully",
        info:du
    });

};


module.exports={createUser,readUser,updateUser,deleteUser};