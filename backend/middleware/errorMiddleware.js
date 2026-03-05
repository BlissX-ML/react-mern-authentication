// 普通中间件 → 包含 3 个参数
const notFound = (req, res, next) => {
	// req.originalUrl 表示客户端请求的原始 URL
	const error = new Error(`Not found - ${req.originalUrl}`);
	res.status(404);
	next(error);
};

// 错误处理中间件 → 包含 4 个参数
// 用于捕获所有错误并返回给客户端
const errorHandler = (err, req, res, next) => {
	// res.statusCod 表示响应对象属性。如果前面没设置状态码，就默认 500
	let statusCode = res.statusCode === 200 ? 500 : res.statusCode;

	let message = err.message;

	if (err.name === "CastError" && err.kind === "ObjectId") {
		statusCode = 404;
		message = "Resource not found";
	}

	res.status(statusCode).json({
		message,
		// err.stack 显示错误发生的位置和调用链
		stack: process.env.NODE_ENV === "production" ? null : err.stack,
	});
};

export { notFound, errorHandler };
