import express from "express";
import {
  allUser,
  deleteUser,
  login,
  register,
  updateProfile,
  forgotPassword,
  resetPassword
} from "../controller/authcontroller.js";





const authRouter = express.Router();

authRouter.post("/forgot-password", forgotPassword);

authRouter.post("/reset-password/:token", resetPassword);


// Get Method
authRouter.get("/all-users", allUser);

// Post Method
authRouter.post("/register", register);

authRouter.post("/login", login);

// Put Method
authRouter.put("/update-profile", updateProfile);

// Delete Method
authRouter.delete("/delete-account", deleteUser);

export default authRouter;
