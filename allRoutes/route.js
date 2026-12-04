const express=require('express')
const recipeController=require('../controllers/recipeController')
const feedbackController=require('../controllers/feedbackController')
const userController=require('../controllers/userController')
const saveRecipeController=require('../controllers/saveRecipeController')
const downloadController=require('../controllers/downloadController')
const jwtMiddleware=require('../middleware/jwtMiddleware')
const multerMiddleware=require('../middleware/multerMiddleware')
const adminMiddleware=require('../middleware/adminMiddleware')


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

//All Approved Feedbacks
route.get('/approved-feedbacks',feedbackController.getallPositiveFeedback)



// --------------AUTHORIZED ROTES----------------------------------

//Get Singe Recipe
route.get('/recipe/:id',jwtMiddleware,recipeController.viewRecipeController)


//Get Related Recipe
route.get('/related-recipe/:id',jwtMiddleware,recipeController.getRelatedController)

//Login User---(ivde jwt middle ware vechale ready avollu soo ippo no use!!)
route.post('/user-collection/:id',jwtMiddleware,saveRecipeController.addRecipeToCollectionController)




//User Collection---(ivde jwt middle ware vechale ready avollu soo ippo no use!!)
route.get('/user-collection',jwtMiddleware,saveRecipeController.getUserCollectionController)


//Delete Recipe from Collection---(ivde jwt middle ware vechale ready avollu soo ippo no use!!)
route.delete('/recipe-delete/:id',jwtMiddleware,saveRecipeController.deleteRecipeCollectionController)


//Download Recipe---(ivde jwt middle ware vechale ready avollu soo ippo no use!!)
route.post('/download/:id',jwtMiddleware,downloadController.downloadRecipe)


//Get all downloads Recipe---(ivde jwt middle ware vechale ready avollu soo ippo no use!!)
route.get('/download-list',jwtMiddleware,downloadController.getAllDownloadRecipe)


//Edit user Picture
// console.log("JWT",typeof jwtMiddleware);
// console.log("Multer",typeof multerMiddleware);
// console.log("Controller",typeof userController.editUserController);


route.put('/user/:id',jwtMiddleware,multerMiddleware,userController.editUserController)


//--------------ADMIN-------------------------



// Get all Users by ADMIN
route.get('/get-users',adminMiddleware,userController.getAllUserController)

//Get all Dwonloads List By ADMIN
route.get('/get-all-downloads',adminMiddleware,downloadController.getAllDownloadRecipeListAdmin)

//Get all Feedback By ADMIN
route.get('/get-all-feedback',adminMiddleware,feedbackController.getAllfeedbackListController)

//Update Feedback Status
route.put('/feedback/:id',adminMiddleware,feedbackController.updateFeedbackStatusController)

//add Recipe By Admin
route.post('/add-recipe',adminMiddleware,recipeController.addNewRecipeController)

//Edit Recipe By Admin
route.put('/edit-recipe/:id',adminMiddleware,recipeController.editRecipeController)

//Delete Recipe By Admin
route.delete('/delete-recipe/:id',adminMiddleware,recipeController.deleteRecipeController)



module.exports=route

