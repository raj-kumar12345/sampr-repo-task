const mongoose = require("mongoose");


const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        email:{
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        password: {
            type: String,
            minlength: 6,
            required: true,
        },
        phone: {
            type: String,
            type: Number,
            minlength: 10,
            maxlength: 10,
            required: true,
        },
        role: {
            type: String,
            enum: ['user','admin'],
            default: 'user'
        }
    }
)


const userModel = mongoose.model("users",userSchema);

module.exports = userModel