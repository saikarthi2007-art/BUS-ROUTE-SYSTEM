const User=require("../models/user")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
const dotenv=require("dotenv")
dotenv.config()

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

const loginUser = async(req,res)=>{
    try{
        const {email,password}=req.body;
        const user=await User.findOne({email})
        const validpassword=await bcrypt.compare(password,user.password)
        if(!user){
            return res.status(400).json({
                success:false,
                message:"no user id found"
            })
        }
        if(!validpassword){
            return res.status(400).json({
                success:false,
                message:"password is wrong"
            })
        }
        const token=jwt.sign({
            id:user._id,
            role:"user"
        },
        process.env.JWT_SECRET,{
            expiresIn: "1d"
        }
    )
        res.status(200).json({
            success:true,
            message:"log in successful",
            token: token,
            user: {
                id:user._id,
                name:user.name,
                email:user.email,
                number:user.number
            }
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:error,
        })
    }
}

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
        res.status(500).json({
            success:false,
            message:"data displayed failed"
        })
    }
}


module.exports={registerUser,loginUser,getUser}