import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import expressAsyncHandler from "express-async-handler";
import User from "../models/userModel.js";

// @desc    Register a new user
// @route   POST /api/users
// @access  Public

const registerUser = expressAsyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      error: "Please fill in all the details",
    });
  }
  const userExists = await User.findOne({ email });
  if (userExists) {
    return res.status(400).json({
      error: "User already exists please use some other email",
    });
  }
  //Hashed password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  //Create a new user
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });
  if (user) {
    res.status(201).json({
      _id: user.id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } else {
    res.status(400).json({
      success: false,
      message: "Invalid user data",
    });
  }
});

// @desc    Authenticate a new user
// @route   POST /api/users/login
// @access  Pub lic

const loginUser = expressAsyncHandler(async (req, res) => {
  //   res.json({ message: "User logged in" });
  const { email, password } = req.body;

  //check for user email
  const user = await User.findOne({ email });

  if (user && (await bcrypt.compare(password, user.password))) {
    res.status(201).json({
      _id: user.id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } else {
    res.status(400).json({
      success: false,
      message: "Invalid user credentials",
    });
  }
});

// @desc    Get user data
// @route   GET /api/users/me
// @access  Private

const getMe = expressAsyncHandler(async (req, res) => {
  // res.json({ message: "User data display" });
 
  res.status(200).json(req.user);
});
//Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

export { registerUser, loginUser, getMe };
