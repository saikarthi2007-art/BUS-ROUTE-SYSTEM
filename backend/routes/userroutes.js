const express=require("express");
const { registerUser, loginUser, getUser } = require("../controller/usercontroller");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const router=express.Router()
router.post("/register",registerUser)
router.post("/login",loginUser)
router.get("/getusers",authmiddleware,authorizedrole("admin"),getUser)

module.exports=router;
