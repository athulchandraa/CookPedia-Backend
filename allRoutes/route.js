const express=require('express')
const recipeController=require('../controllers/recipeController')
const feedbackController=require('../controllers/feedbackController')
const userController=require('../controllers/userController')

const route=new express.Router()


//-----------------UN-AUTHORIZED ROUTE---------------------


//Get All Recipes
route.get('/all-recipes',recipeController.getAllRecipeController)

//Add feedback
route.post('/feedbacks',feedbackController.addFeedbackController)

//Register User
route.post('/register-user',userController.registerUserController)

//Login User
route.post('/login-user',userController.loginUserController)

module.exports=route

