const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minlength:[3,"enter a valid name"]
    },
    email: {
        type: String,
        unique: true,
        required: true,
        trim: true
    },
    number: {
        type: String,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minlength:[8,"enter a valid password"]
    },
    role:{
        type: String,
        default: "user"
    },
    profilePhotoKey:{
        type:String,
        default: null
    }
})

module.exports = mongoose.model("User", userSchema)
