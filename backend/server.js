import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import userRoutes from "./routes/userRoutes.js"; // 导入时更换原变量名
import { errorHandler, notFound } from "./middleware/errorMiddleware.js";
import connectDB from "./config/db.js";

dotenv.config();
const port = process.env.PORT || 5000; // 提取环境变量内的 PORT 数值

connectDB();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser()); // cookie-parser 解析，转换 cookie 为对象形式

// 凡是 /api/users 的 URL 均通过 userRoutes 去控制
app.use("/api/users", userRoutes);

app.get("/", (req, res) => res.send("Server is ready"));

app.use(notFound); // 当请求 URL 没有匹配任何路由时才会执行
app.use(errorHandler); // 统一处理错误中间体

app.listen(port, () => console.log(`Server started on port ${port}`));
