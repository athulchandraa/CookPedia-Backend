const recipes=require('../models/recipeModel')

//Get Recipe
exports.getAllRecipeController=async(req,res)=>{
    console.log("Inside getAllRecipeController");
    const allRecipes=await recipes.find()
    res.status(200).json(allRecipes)
}



//View  Recipe
exports.viewRecipeController=async(req,res)=>{
    console.log("Inside viewRecipeController");
    const{id}=req.params
    const viewRecipes=await recipes.findById({_id:id})
    res.status(200).json(viewRecipes)
}


//Get Related Recipe
exports.getRelatedController=async(req,res)=>{
    console.log("Inside getRelatedController");
    const{cuisine}=req.query
    const{id}=req.params
    const relatedRecipe=await recipes.find({cuisine,_id:{$ne:id}})
    res.status(200).json(relatedRecipe)
}