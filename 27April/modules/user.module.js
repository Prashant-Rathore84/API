import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    userName:{
        required: true,
        type: String,
        unique: true
    },
    email:{
        required:true,
        type:string,
        unique:true,
        lowercase: true
    },
    password:{
        type:text,
        required:[true, "password is required"]
    }
},{timestamps:true})

export const User = mongoose.model("User",userSchema)