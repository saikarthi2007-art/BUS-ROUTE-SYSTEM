const express=require("express");
const router=express.Router()

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const { getUser, getUserbyId, updateuserprofile, uploadProfilePhoto, getProfilePhoto } = require("../controller/usercontroller");
const upload = require("../middleware/uploadmiddle");


router.get("/getusers",authmiddleware,authorizedrole("admin"),getUser)
router.get("/getuserbyid",authmiddleware,getUserbyId)
router.patch("/updateuserprofile",authmiddleware,authorizedrole("admin"),updateuserprofile)

router.post(
  "/upload-profile-photo",
  authmiddleware,
  upload.single("profilePhoto"),
  uploadProfilePhoto
);


router.get(
  "/get-profile-photo",
  authmiddleware,
  getProfilePhoto
);

module.exports=router;