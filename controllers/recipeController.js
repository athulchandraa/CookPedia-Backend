const recipes=require('../models/recipeModel')

//Get Recipe
exports.getAllRecipeController=async(req,res)=>{
    console.log("Inside getAllRecipeController");
    const allRecipes=await recipes.find()
    res.status(200).json(allRecipes)
}