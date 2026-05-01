import mongoose from 'mongoose'

const addressSchema = new mongoose.Schema({
 City:{
    type:String,
    required: true,
 },
 State:{
    type:String,
    required:true
 },
 Home:{
    type:Number,
    unique:true,
    required: [true, "Home number is must"]
 }
},{timestamps:true})


export const Address = mongoose.model("Address",addressSchema)