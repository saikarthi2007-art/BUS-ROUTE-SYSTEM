const User=require("../models/user")

const getUser=async(req,res)=>{
    try{
        const users=await User.find().select("-password")
        res.status(200).json({
            success:true,
            message:"data displayed successfully",
            data: users
        })
    }
    catch(error){
        next(error)
    }
}

const getUserbyId=async(req,res)=>{
    try{
        const userdatabyid=await User.find(req.user.id).select("-password")
        res.status(200).json({
            success:true,
            message:"data fetched successfully",
            data: userdatabyid
        })
    }
    catch(error){
        next(error)
    }
}

module.exports={getUser,getUserbyId};