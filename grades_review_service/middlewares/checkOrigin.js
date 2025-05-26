module.exports = (expectedValue = "api-gateway") => {
  return (req, res, next) => {
    const trustedOrigin = req.headers["x-trusted-origin"];

    if (trustedOrigin !== expectedValue) {
      return res.status(403).json({
        status: "failed",
        info: "Forbidden Access",
      });
    }

    next();
  };
};
