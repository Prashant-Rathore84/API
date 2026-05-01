import mongoose from 'mongoose'

const HospitalSchema = new mongoose.Schema({
  Name:{
    type:String,
    required:[true,"Name is must"]
  },
  Speciality:{
    type:String,
    required:true,
  }
}, {timestamps:true})

export const hospital = mongoose.model("hospital", HospitalSchema)

