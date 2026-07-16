const urlModel=require("../model/urlModel");
const shortid = require("shortid");

const createURL= async(req,res)=>{
    const {original_url}=req.body;
    const short_url=shortid.generate();
    let cu=await urlModel.create({original_url,short_url});
    res.status(201).json({
        message:"URL shortend successfully",
        info:cu
    });

};

const readURL=async (req,res)=>{
    const id=req.params.id;
    const ru=await urlModel.findOne({short_url:id});
    ru.clicks++;
    await ru.save();

    res.redirect(ru.original_url);
    res.status(200).json({
        message:"URL shortend successfully",
        info:ru
    });
}



module.exports={createURL,readURL};