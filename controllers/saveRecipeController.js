const saveRecipes=require('../models/saveRecipeModel')

//Add Recipe to Collection
exports.addRecipeToCollectionController=async(req,res)=>{
    console.log("Inside addRecipeToCollectionController");
    const{id}=req.params    
    const userMail=req.payload
    const{name,image}=req.body

    console.log(id,userMail);
    

    //Check Existing Recipe
    const existingRecipe=await saveRecipes.findOne({recipeId:id,userMail:userMail})
    console.log(existingRecipe);
    
    
    if(existingRecipe){

        res.status(409).json("Recipe already in Collection")
    }else{
        const newRecipe=await saveRecipes.create({
            recipeId:id,name,image,userMail
        })

        res.status(201).json(newRecipe)
    }
}




//Get user Collection
exports.getUserCollectionController=async(req,res)=>{
    console.log("Inside getUserCollectionController");
    const userMail=req.payload
    const userCollection=await saveRecipes.find({userMail})
    res.status(200).json(userCollection)
}


// Delete Recipe from Collection
exports.deleteRecipeCollectionController=async(req,res)=>{
    console.log("Inside deleteRecipeCollectionController");
    const{id}=req.params
    const recipeDetails=await saveRecipes.findByIdAndDelete({_id:id})
    res.status(200).json(recipeDetails)
}



