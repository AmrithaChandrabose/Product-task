
 require('dotenv').config()

//1. import express
const express=require('express')
const router=require('./routes/productRoutes')


 require('./config/db')

//2. create an app using express
const server=express()

server.use(express.json())
server.use(router)


//3. endpoint creation- localhost:3000
server.get('/',(req,res)=>{
    res.json({"message":"WELCOME TO EXPRESS SERVER"})
})

//4. server listen
server.listen(process.env.PORT,()=>{
    console.log("Server running on the port 3000")
})
