import mongoose from "mongoose"

const itemSchema = new mongoose.Schema({
  name: String,
  description: String,
}, { timestamps: true })

export default mongoose.model("Item", itemSchema)