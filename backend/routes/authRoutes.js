import express from "express";

import {
  signup,
  login,
  logout,
} from "../controllers/authController.js";

const router = express.Router();

// Sign Up
router.post("/signup", signup);

// Login / Sign In
router.post("/login", login);

// Logout
router.post("/logout", logout);

export default router;