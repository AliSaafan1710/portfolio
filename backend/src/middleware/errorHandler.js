export function notFoundHandler(req, res) {
  res.status(404).json({
    error: "Route not found",
    path: req.originalUrl,
  });
}

export function errorHandler(err, _req, res, _next) {
  console.error("[API Error]", err.message);

  if (res.headersSent) return;

  if (err.message === "Origin is not allowed by CORS.") {
    return res.status(403).json({ error: err.message });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({
      error: "Validation failed",
      details: Object.values(err.errors).map((e) => e.message),
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({
      error: "Duplicate record already exists.",
    });
  }

  const status = err.statusCode || 500;
  return res.status(status).json({
    error: status === 500 ? "Internal server error." : err.message,
  });
}
