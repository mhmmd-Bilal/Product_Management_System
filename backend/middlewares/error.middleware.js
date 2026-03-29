export const notFound = (req, res, next) => {
  res.status(404);
  const error = new Error(`Route not found: ${req.originalUrl}`);
  next(error);
};


export const errorHandler = (err, req, res, next) => {
  console.error(err); // log for debugging

  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message || "Internal Server Error";

  // Mongoose Bad ObjectId
  if (err.name === "CastError") {
    message = "Resource not found (Invalid ID)";
    statusCode = 404;
  }

  // Duplicate key error (e.g., unique email/category)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    message = `${field} already exists`;
    statusCode = 400;
  }

  // Validation error
  if (err.name === "ValidationError") {
    message = Object.values(err.errors)
      .map(val => val.message)
      .join(", ");
    statusCode = 400;
  }

  res.status(statusCode).json({
    success: false,
    message,
    // show stack only in development
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined
  });
};