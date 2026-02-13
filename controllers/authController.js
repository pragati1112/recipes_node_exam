const User = require("../models/user");
const jwt = require("jsonwebtoken");

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role, username: user.username },
    "secretKey",
    { expiresIn: "1d" }
  );
};

// Register
exports.register = async (req, res) => {
  try {
    const { username, password, role } = req.body;
    await User.create({ username, password, role });
    res.redirect('/login');
  } catch (error) {
    res.render('register', { error: error.message });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) return res.render('login', { error: "Invalid credentials" });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.render('login', { error: "Invalid credentials" });

    const token = generateToken(user);

    res.cookie("token", token, {
      httpOnly: true,
    });

    res.redirect('/recipes');
  } catch (error) {
    res.render('login', { error: error.message });
  }
};

// Logout
exports.logout = (req, res) => {
  res.clearCookie("token");
  res.redirect('/login');
};
