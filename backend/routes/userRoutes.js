// 各个路由下的操作逻辑

import express from "express";
import {
	authUser,
	registerUser,
	logoutUser,
	getUserProfile,
	updateUserProfile,
} from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// 当 url 是 /auth 时，通过 authUser 的 controller 去控制
router.post("/", registerUser);
router.post("/auth", authUser);

router.post("/logout", logoutUser);
router
	.route("/profile")
	.get(protect, getUserProfile)
	.put(protect, updateUserProfile);

export default router;
