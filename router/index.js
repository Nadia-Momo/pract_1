const express = require('express')
const route=express.Router()
const authRouter=require("./auth")
const productRouter=require("./product")
route.use("/auth",authRouter)
route.use("/product",productRouter)
route.get("/",(req,res)=>{
  res.send("server")  
})
route.use((req,res)=>{
    res.send("404 not found")
})
module.exports=route