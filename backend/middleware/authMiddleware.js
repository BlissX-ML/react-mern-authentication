import jwt from "jsonwebtoken";
import asyncHandler from "express-async-handler";
import User from "../models/userModel.js";

const protect = asyncHandler(async (req, res, next) => {
	let token;

	token = req.cookies.jwt; // 从 cookie 里取 token

	if (token) {
		try {
			const decoded = jwt.verify(token, process.env.JWT_SECRET);
			req.user = await User.findById(decoded.userId).select("-password"); // 获取的是 jwt.sign 的第一参数 userId
			next();
		} catch (errror) {
			res.status(401);
			throw new Error("Not authorized, invalid token");
		}
	} else {
		res.status(401);
		throw new Error("Not authorized, no token");
	}
});

export { protect };
