const express=require("express");
const router=express.Router()

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const { getUser, getUserbyId, updateuserprofile } = require("../controller/usercontroller");


router.get("/getusers",authmiddleware,authorizedrole("admin"),getUser)
router.get("/getuserbyid",authmiddleware,getUserbyId)
router.patch("/updateuserprofile",authmiddleware,authorizedrole("admin"),updateuserprofile)
module.exports=router;