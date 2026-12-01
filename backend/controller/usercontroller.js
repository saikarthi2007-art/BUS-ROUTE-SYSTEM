const User=require("../models/user")
const bcrypt=require("bcrypt")

const registerUser=async(req,res)=>{
    try{
        const{name,email,password,number}=req.body

        const hashpassword=await bcrypt.hash(password,10)

        const data=new User({
            email,
            password:hashpassword,
            name,
            number
        })
        
        await data.save()
        res.status(200).json({
            success:true,
            message:"Data stored successfully",
            data: data
        }) 
    }
    catch(error){

        if(error.name === "ValidationError"){
            return res.status(400).json({
                success:false,
                message:error.message
            })
        }
        if (error.code===11000){
            return res.status(409).json({
                success:false,
                message:"email already exist"
            })
        }

        res.status(500).json({
            success:false,
            message:"Registration failed",
            data: error
        })
    }
}



module.exports={registerUser}