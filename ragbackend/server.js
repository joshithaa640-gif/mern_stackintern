import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import documentRoutes from "./routes/documentRoutes.js"
import dns from "dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);
dotenv.config();
const app=express();
app.use(cors({
    origin:["http://localhost:5173","http://localhost:5174"]
}));
app.use(express.json());

//PDF chatbot APIs
app.use("/api/documents",documentRoutes);
const PORT =process.env.PORT||5000;
connectDB().then(()=>{
    app.listen(PORT,()=>{
        console.log(`Server running on ${PORT}`);
    });

});