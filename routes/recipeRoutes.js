const express = require('express');
const router = express.Router();
const recipeController = require('../controllers/recipeController');
const { verifyToken } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');

router.get('/', verifyToken, recipeController.getAllRecipes);
router.get('/my-recipes', verifyToken, recipeController.getMyRecipes);
router.get('/new', verifyToken, recipeController.createRecipeForm);
router.post('/', verifyToken, upload.single('image'), recipeController.createRecipe);
router.get('/:id', verifyToken, recipeController.getRecipeById);
router.get('/:id/edit', verifyToken, recipeController.editRecipeForm);
router.post('/:id', verifyToken, upload.single('image'), recipeController.updateRecipe); // Using POST for form submission simplicity, or method-override
router.post('/:id/delete', verifyToken, recipeController.deleteRecipe);

module.exports = router;
