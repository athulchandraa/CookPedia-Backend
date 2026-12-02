//add to download List

const downloads=require('../models/downloadsModel')


//Download Recipe
exports.downloadRecipe=async(req,res)=>{
    console.log("Inside downloadRecipe");
    const {id}=req.params
    const userMail=req.payload
    const{name,cuisine,image}=req.body
    const existingRecipe=await downloads.findOne({recipeId:id})
    if(existingRecipe){
        existingRecipe.count+=1
        await existingRecipe.save()
        res.status(200).json(existingRecipe)
    }else{
        const newUser=await downloads.create({
            recipeId:id,name,image,cuisine,count:1,userMail
        })
        res.status(201).json(newUser)
    }
}

//Get user Downloaded Recipe List
exports.getAllDownloadRecipe=async(req,res)=>{
    console.log("Inside getAllDownloadRecipe");
    const userMail=req.payload
    const allDownloadList=await downloads.find({userMail})
    res.status(200).json(allDownloadList)
}

//Get all Dwonloaded list
exports.getAllDownloadRecipeListAdmin=async(req,res)=>{
    console.log("Inside getAllDownloadRecipeListAdmin");
    const allDownloadListforAdmin=await downloads.find()
    res.status(200).json(allDownloadListforAdmin)
}