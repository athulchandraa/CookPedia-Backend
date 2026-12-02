const feedbacks=require('../models/feedbackModel')


// Add Feedbacks

exports.addFeedbackController=async(req,res)=>{
    console.log("Inside addFeedbackController");
    const{name,email,message}=req.body
    const newFeedBack=await feedbacks.create({name,email,message})
    res.status(201).json(newFeedBack)
}


//Get all Feedback list
exports.getAllfeedbackListController=async(req,res)=>{
    console.log("Inside getAllfeedbackListController");
    const allFeedbackList=await feedbacks.find()
    res.status(200).json(allFeedbackList)
}