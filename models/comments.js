const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
    content: String,
    recipe: { type: mongoose.Schema.Types.ObjectId, ref: 'Recipe' },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

module.exports = mongoose.model('Comment', commentSchema);
