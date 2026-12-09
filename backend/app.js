import express from "express"
import helmet from "helmet"
import errorHandler from "./middleware/errorHandler.js"
import studentRouter from "./route/studentRouter.js"
import cors from "cors"
import cookieParser from "cookie-parser"
import aiRouter from "./route/aiRouter.js"

const app = express()

app.use(cors({
    origin :  process.env.CLIENT_URL,
    credentials : true
}))

//read json data from request body
app.use(express.json())
app.use("/api/ai", aiRouter)
// Adding Security to the App
app.use(helmet())

//Read cookies
app.use(cookieParser())

app.use("/api/students", studentRouter)

//simple API route
app.get("/api/student", (req,res)=>{
    res.json({
        "message":"student api"
    })
})



app.get("/health",(req,res,next)=>{
   res.status(200).json({
    success : true,
    message : "Backend is running"
   })
}) 

app.use(errorHandler)

export default app