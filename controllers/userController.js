const users=require('../models/userModel')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')

//For Register
exports.registerUserController=async(req,res)=>{
    console.log("Inside Register controller");
    const{username,email,password}=req.body

    //Check Existing User
    const existingUser=await users.findOne({email})
    if(existingUser){
        res.status(409).json({
            message:"User Already Exist"
        })
    }else{
        const encPass=await bcrypt.hash(password,10)
        const newUser=await users.create({
            username,email,password:encPass
        })

        res.status(201).json({
            message:"User Added successfully",
            data:newUser
        })
    }
}

//For Login
exports.loginUserController=async(req,res)=>{
    console.log("Inside loginUserController");
    const{email,password}=req.body

    //Check Existing User
    const existingUser=await users.findOne({email})
    if(existingUser){
        const isPasswordMatch=await bcrypt.compare(password,existingUser.password)

        if(isPasswordMatch){
            const genToken=await jwt.sign({userMail:email,role:existingUser.role},process.env.SECRET_KEY)
            res.status(200).json({
            message:"Authentication Success",
            data:existingUser,
            token:genToken
        })

        }else{
            res.status(401).json({
            message:"Authentication Failed",
        })
        }

    }else{
        res.status(401).json({
            message:"User Not Foound",
        })
    }
}

//Edit User Profile
exports.editUserController=async(req,res)=>{
    console.log("Inside edit User Controller");
    const uploadPicture=req.file
    const{id}=req.params
    const existingUser=await users.findById({_id:id})
    existingUser.picture=uploadPicture.filename
    await existingUser.save()
    res.status(200).json(existingUser)
}


// Get all User details
exports.getAllUserController=async(req,res)=>{
    console.log("Inside GetAllUser Controller");
    const allUserList=await users.find({role:{$eq:"user"}})
    res.status(200).json(allUserList)
}