const Recipe = require('../models/recipes');

exports.getAllRecipes = async (req, res) => {
    try {
        const recipes = await Recipe.find().populate('author');
        res.render('recipes', { recipes, user: req.user });
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getMyRecipes = async (req, res) => {
    try {
        const recipes = await Recipe.find({ author: req.user.id });
        res.render('myRecipes', { recipes, user: req.user });
    } catch (error) {
        res.status(500).send(error.message);
    }
};

const Comment = require('../models/comments');

exports.getRecipeById = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id).populate('author');
        const comments = await Comment.find({ recipe: req.params.id }).populate('author');
        res.render('recipeItem', { recipe, comments, user: req.user });
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.createRecipeForm = (req, res) => {
    res.render('recipeForm', { user: req.user, recipe: null });
};

exports.createRecipe = async (req, res) => {
    try {
        const { title, ingredients, instructions } = req.body;
        let image = '';
        if (req.file) {
            image = '/uploads/' + req.file.filename;
        } else {
            image = req.body.image; 
        }

        await Recipe.create({
            title,
            ingredients,
            instructions,
            image,
            author: req.user.id
        });
        res.redirect('/recipes/my-recipes');
    } catch (error) {
        res.status(400).send(error.message);
    }
};

exports.editRecipeForm = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);
        if (recipe.author.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).send('Unauthorized');
        }
        res.render('recipeForm', { user: req.user, recipe });
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateRecipe = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);
        if (recipe.author.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).send('Unauthorized');
        }

        const { title, ingredients, instructions } = req.body;
        let updateData = { title, ingredients, instructions };

        if (req.file) {
            updateData.image = '/uploads/' + req.file.filename;
        } else if (req.body.image) {
        
            updateData.image = req.body.image;
        }

        await Recipe.findByIdAndUpdate(req.params.id, updateData);
        res.redirect('/recipes/my-recipes');
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteRecipe = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);
        if (recipe.author.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).send('Unauthorized');
        }
        await Recipe.findByIdAndDelete(req.params.id);
        res.redirect('/recipes/my-recipes');
    } catch (error) {
        res.status(500).send(error.message);
    }
};
