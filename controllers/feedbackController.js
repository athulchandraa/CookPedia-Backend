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



//Update feedback Status
exports.updateFeedbackStatusController=async(req,res)=>{
    console.log("Inside updateFeedbackStatusController");
    const{id}=req.params
    const{status}=req.body
    const updateFeedback=await feedbacks.findById({_id:id})
    updateFeedback.status=status
    await updateFeedback.save()
    res.status(200).json(updateFeedback)
}

//Get all Positive Feedbacks
exports.getallPositiveFeedback=async(req,res)=>{
    console.log("Inside getallPositiveFeedback");
    const allFeedbacks=await feedbacks.find({status:{$eq:'Approved'}})
    res.status(200).json(allFeedbacks)
}