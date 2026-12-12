// Uchit Joshi

// Import Express to create a modular router.
import express from "express";

// Import controller functions for task operations.
import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
} from "../controllers/taskController.js";

// Create a separate router for task endpoints.
const router = express.Router();

// Configure the root task route for creation and retrieval.
router.route("/")
  .post(createTask)
  .get(getTasks);

// Configure the individual task route for CRUD operations.
router.route("/:id")
  .get(getTaskById)
  .put(updateTask)
  .patch(updateTask)
  .delete(deleteTask);

// Export the router for registration in server.js.
export default router;