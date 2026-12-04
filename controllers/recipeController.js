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

// Add New Recipe
exports.addNewRecipeController=async(req,res)=>{
    console.log("Inside addNewRecipeController");
    const{name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType}=req.body
    const existingRecipe=await recipes.findOne({name})
    if(existingRecipe){
        res.status(409).json("Recipe Already Existing...")
    }else{
        const newRecipe=await recipes.create({name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType})
        res.status(201).json(newRecipe)
    }
}


// Edit Recipe
exports.editRecipeController=async(req,res)=>{
    console.log("Inside editRecipeController");
    const{id}=req.params
    const{name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType}=req.body
    const updatedRecipe=await recipes.findByIdAndUpdate({_id:id},{name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType},{new:true})
    res.status(201).json(updatedRecipe)
}


// Delete Recipe
exports.deleteRecipeController=async(req,res)=>{
    console.log("Inside deleteRecipeController");
    const{id}=req.params
    const recipeDetails=await recipes.findByIdAndDelete({_id:id})
    res.status(201).json(recipeDetails)
}