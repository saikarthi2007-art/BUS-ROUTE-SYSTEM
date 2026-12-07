const user = require("../models/user")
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

const updateuserprofile=async(req,res,next)=>{
    try{
        const {id,name,email,age}=req.body;
        const update={}
        if(id===undefined){
            return res.status(400).json({
                success:false,
                message:"no values to be updated"
            })
        }
        if(name!==undefined) update.name=name
        if(email!==undefined) update.email=email
        if(age!==undefined) update.age=age

        if(Object.keys(update).length==0){
            return res.status(400).json({
                success:false,
                message:"no values to be updated"
            })
        }

        const updateuser=await user.findByIdAndUpdate(id,
            update,{
                new:true,
                runValidators:true
            }
        ).select("-password")

        if(!updateuser){
            return res.status(400).json({
                success:false,
                message:"no user found"
            })
        }
        res.status(200).json({
            success:true,
            message:"data updated successfully"
        })
    }
    catch(error){
        next(error)
    }
}

module.exports={getUser,getUserbyId,updateuserprofile};