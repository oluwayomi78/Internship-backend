import express from "express";
import { getAllUsers, addUser } from "../controllers/adminController.js";
import { protect, admin } from "../middleware/auth.js";

const router = express.Router();

router.get("/users", protect, admin, getAllUsers);
router.post("/users", protect, admin, addUser);

export default router;