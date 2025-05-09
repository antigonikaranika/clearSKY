const errorHandler = (err, req, res, next) => {
  if (err.response && err.response.data) {
    res.status(err.response.status).json(err.response.data);
  } else {
    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
      status: "failed",
      info: err.message || "Internal server error",
    });
  }
};

module.exports = errorHandler;
