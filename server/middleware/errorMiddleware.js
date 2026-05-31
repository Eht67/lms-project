const errorMiddleware = (err, req, res, next) => {
  let statusCode = res.statusCode || 500;

  if (statusCode === 200) {
    statusCode = 500;
  }

  /* Mongo Duplicate Key Error */
  if (err.code === 11000) {
    statusCode = 400;

    err.message = "Duplicate field value entered";
  }

  /* Mongo Cast Error */
  if (err.name === "CastError") {
    statusCode = 404;

    err.message = "Resource not found";
  }

  res.status(statusCode).json({
    success: false,
    message: err.message || "Server Error",
  });
};

export default errorMiddleware;
