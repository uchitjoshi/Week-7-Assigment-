
// Uchit Joshi

// Import Express to create the backend application.
import express from "express";

// Import dotenv to load environment variables.
import dotenv from "dotenv";

// Import the MongoDB connection function.
import connectDB from "./config/db.js";

// Import the task routes.
import taskRoutes from "./routes/taskRoutes.js";

// Import middleware for handling errors and unknown routes.
import {
  notFound,
  errorHandler
} from "./middleware/errorMiddleware.js";

// Load variables from the .env file.
dotenv.config();

// Initialize the Express application.
const app = express();

// Parse incoming JSON request bodies.
app.use(express.json({ limit: "10kb" }));

// Register task endpoints under the /api/tasks path.
app.use("/api/tasks", taskRoutes);

// Temporary route for testing Internal Server Error (500).
app.get("/api/test-error", (req, res, next) => {
  // Create an unexpected error and pass it to error middleware.
  next(new Error("Testing Internal Server Error"));
});

// Create a basic health-check endpoint.
app.get("/", (req, res) => {
  // Confirm that the API server is responding.
  res.status(200).json({
    message: "Collaborative To-Do REST API is running"
  });
});

// Handle requests to undefined routes.
app.use(notFound);

// Register centralized error-handling middleware.
app.use(errorHandler);

// Read the port from environment variables or use 5000.
const PORT = process.env.PORT || 5000;

// Create an asynchronous function to start the server.
const startServer = async () => {
  // Establish the database connection before starting Express.
  await connectDB();

  // Start listening for incoming HTTP requests.
  app.listen(PORT, () => {
    // Display the server address in the terminal.
    console.log(`Server running at http://localhost:${PORT}`);
  });
};

// Start the application.
startServer();
