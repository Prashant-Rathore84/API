import "dotenv/config"
import express from "express"
import cors from "cors"
import connectDB from "./config/db.js"
import itemRoutes from "./routes/item.routes.js"

const app = express()

connectDB()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use("/api/items", itemRoutes)

app.listen(process.env.PORT||3000, () => {
  console.log(`Server running on port ${process.env.PORT}`)
})