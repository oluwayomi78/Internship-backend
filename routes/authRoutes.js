import express from "express";
import { protect } from "../middleware/auth.js";
import { signup, login, getUser, logout } from "../controllers/authController.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/profile", protect, getUser);
router.post("/logout", logout);

export default router;