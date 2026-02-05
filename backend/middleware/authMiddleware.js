import jwt from "jsonwebtoken";
import expressAsyncHandler from "express-async-handler";
import User from "../models/userModel.js";

export const protect = expressAsyncHandler(async (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")//comes with token
  ) {
    try {
      //Get token from header
      token = req.headers.authorization.split(" ")[1];
      //verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      // console.log("Decoded", decoded);
      // Decoded { id: '6914266126dd3735e4f253bb', iat: 1763013107, exp: 1765605107 }
      //Get user from token from mongodb so it comes with password
      req.user = await User.findById(decoded.id).select("-password");
      next();
    } catch (error) {
      console.log(error);
      res.status(401).json({
        success: false,
        message: "Not Authorized",
      });
    }
  }
  if (!token) {
    res.status(401).json({
      success: false,
      message: "Not Authorized, No token",
    });
  }
});
