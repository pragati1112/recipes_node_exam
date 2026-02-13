// require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());
app.set('view engine', 'ejs');
app.use(express.static('public'));

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/recipe_app')
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Routes
app.use('/', require('./routes/authRoutes'));
app.use('/recipes', require('./routes/recipeRoutes'));
app.use('/comments', require('./routes/commentRoutes'));

app.get('/', (req, res) => {
    res.redirect('/recipes');
});

const PORT = 8000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
