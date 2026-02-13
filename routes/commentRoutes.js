const express = require('express');
const router = express.Router();
const Comment = require('../models/comments');
const { verifyToken } = require('../middleware/authMiddleware');

router.post('/:recipeId', verifyToken, async (req, res) => {
    try {
        await Comment.create({
            content: req.body.content,
            recipe: req.params.recipeId,
            author: req.user.id
        });
        res.redirect(`/recipes/${req.params.recipeId}`);
    } catch (error) {
        res.status(400).send(error.message);
    }
});

module.exports = router;
