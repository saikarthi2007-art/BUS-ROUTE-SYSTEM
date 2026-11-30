const User=require("../models/user")

const registerUser=async(req,res)=>{
    try{
        const{name,password}=req.body

        const data=new User({
            name,
            password
        })
        
        await data.save
        res.status(200).json({
            success:true,
            message:"Data stored successfully",
            data: data
        }) 
    }
    catch(error){
        response.status(500).json({
            success:false,
            message:"Registration failed",
            data: error
        })
    }
}
module.exports={registerUser}