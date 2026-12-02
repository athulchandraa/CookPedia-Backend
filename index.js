const express=require('express')
const cors=require('cors')
require('dotenv').config()

const route=require('./allRoutes/route')

//Database
require('./config/db')



const server=express()

server.use(cors())
server.use(express.json())
server.use(route)

server.use('/uploads',express.static('./uploads'))

const PORT=process.env.PORT

server.listen(PORT,()=>{
    console.log("Server Running....");
})

server.use((err,req,res,next)=>{
    res.status(500).json(err.message)
})

server.get('/',async(req,res)=>{
    res.status(200).send("<h1>Server Started.....</h1>")
})



