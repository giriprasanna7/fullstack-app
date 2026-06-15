const express=require("express");
const cors=require("cors");
const app=express();
app.use(cors());
app.get("/",(req,res)=>res.send("Backend Running Successfully"));
app.get("/users",(req,res)=>res.json({status:"success",message:"Data from Backend API"}));
app.listen(5000,()=>console.log("Server Running on Port 5000"));