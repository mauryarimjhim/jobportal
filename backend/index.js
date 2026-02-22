import express from 'express';
import cookieParser from 'cookie-parser';
import cors from "cors";
import dotenv from "dotenv";
import connectdb from "./utils/db.js";
dotenv.config({});

const app=express();
connectdb();

app.get("/home",(req,res)=>{
    return res.status(200).json(
        {message:"Welcome to Job Portal Backend",
        success:true
        });
    })
//middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(cookieParser());

const corsOptions={
    origin:"http://localhost:3000",
  credentials:true
}

app.use(cors(corsOptions));


const PORT=process.env.PORT || 3000;
app.listen( PORT,()=>{
    
    console.log(`Server is running on port ${PORT}`);
})