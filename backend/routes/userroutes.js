const express=require("express");
const { registerUser, loginUser, getUser } = require("../controller/usercontroller");
const router=express.Router()
router.post("/register",registerUser)
router.post("/login",loginUser)
router.get("/getusers",getUser)

module.exports=router;
