// Uchit Joshi

// Handle requests sent to undefined API routes.
export const notFound = (req, res, next) => {
  // Return a JSON response identifying the missing route.
  res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
};

// Handle errors passed from routes and controllers.
export const errorHandler = (err, req, res, next) => {
  // Log the complete error on the server for debugging.
  console.error(err);

  // Forward the error if response headers were already sent.
  if (res.headersSent) {
    return next(err);
  }

  // Handle Mongoose schema validation errors.
  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation failed",
      errors: Object.values(err.errors).map(
        (item) => item.message
      )
    });
  }

  // Handle invalid MongoDB data conversion errors.
  if (err.name === "CastError") {
    return res.status(400).json({
      message: "Invalid data format"
    });
  }

  // Handle malformed JSON submitted by the client.
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      message: "Invalid JSON request body"
    });
  }

  // Return a generic response for unexpected server errors.
  // Do not expose internal stack traces to API clients.
  res.status(500).json({
    message: "Internal Server Error"
  });
};