const feedbacks=require('../models/feedbackModel')


// Add Feedbacks

exports.addFeedbackController=async(req,res)=>{
    console.log("Inside addFeedbackController");
    const{name,email,message}=req.body
    const newFeedBack=await feedbacks.create({name,email,message})
    res.status(201).json(newFeedBack)
}