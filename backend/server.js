const express=require("express")
const cors=require("cors")
const connectDB=require("./config/db")
const dotenv=require("dotenv")
dotenv.config()

connectDB()
const userRoutes=require("./routes/userroutes")
const authRoutes=require("./routes/authroutes")
const errorhandling=require("./middleware/errorhandling")
const ratelimit=require("./middleware/ratelimitingmiddleware")
const app=express()

const alloweOrigins=[
    "http://localhost:5173/","https://bus-route-system-self.vercel.app"
]

const corsOptions={
    origin:function(origin,callback){
        if(!origin){
            return callback(null,true)
        }
        if(alloweOrigins.includes(origin)){
            callback(null,true)
        }
        else{
            callback(new Error("not allowed by cors"))
        }
    },
    methods:["GET","POST","PUT","PATCH","DELETE"],
    allowedHeader:["content_type","Authorisation"]

}


app.use(cors(corsOptions))
app.use(express.json())

app.use("/api/users",ratelimit,userRoutes)
app.use("/api/auth",ratelimit,authRoutes)
app.use(errorhandling)

app.listen(5000,()=>{
    console.log("server is running on port 5000"),
    console.log("success")
})

