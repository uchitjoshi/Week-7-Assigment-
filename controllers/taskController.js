// Uchit Joshi

// Import Mongoose to validate MongoDB ObjectIds.
import mongoose from "mongoose";

// Import the Task model for database operations.
import Task from "../models/Task.js";

// CREATE TASK
// Handle POST requests to create a new task.
export const createTask = async (req, res, next) => {
  try {
    // Extract task information from the request body.
    const { title, description, isCompleted, dueDate } = req.body;

    // Check whether the title is a non-empty string.
    if (typeof title !== "string" || !title.trim()) {
      // Return 400 when the title is missing or invalid.
      return res.status(400).json({
        message: "Title is required and must be a non-empty string"
      });
    }

    // Create and save a new task in MongoDB.
    const task = await Task.create({
      title,
      description,
      isCompleted,
      dueDate
    });

    // Return the created task with HTTP 201.
    res.status(201).json(task);
  } catch (error) {
    // Forward unexpected errors to global error middleware.
    next(error);
  }
};

// GET ALL TASKS
// Retrieve tasks and optionally filter by completion status.
export const getTasks = async (req, res, next) => {
  try {
    // Initialize an empty database filter.
    const filter = {};

    // Check whether the completed query parameter exists.
    if (req.query.completed !== undefined) {
      // Accept only true or false as filter values.
      if (!["true", "false"].includes(req.query.completed)) {
        return res.status(400).json({
          message: "completed must be true or false"
        });
      }

      // Convert the query string into a Boolean value.
      filter.isCompleted = req.query.completed === "true";
    }

    // Retrieve matching tasks, newest tasks first.
    const tasks = await Task.find(filter).sort({
      createdAt: -1
    });

    // Return the tasks with HTTP 200.
    res.status(200).json(tasks);
  } catch (error) {
    // Forward unexpected errors to global error middleware.
    next(error);
  }
};

// GET SINGLE TASK
// Retrieve one task using its MongoDB ObjectId.
export const getTaskById = async (req, res, next) => {
  try {
    // Validate the task ID provided in the URL.
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid task ID"
      });
    }

    // Search MongoDB for the task matching the ID.
    const task = await Task.findById(req.params.id);

    // Return 404 if the task does not exist.
    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    // Return the requested task with HTTP 200.
    res.status(200).json(task);
  } catch (error) {
    // Forward unexpected errors to global error middleware.
    next(error);
  }
};

// UPDATE TASK
// Modify an existing task using PUT or PATCH.
export const updateTask = async (req, res, next) => {
  try {
    // Validate the ObjectId supplied in the URL.
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid task ID"
      });
    }

    // Define the fields that users are allowed to update.
    const allowedFields = [
      "title",
      "description",
      "isCompleted",
      "dueDate"
    ];

    // Extract the names of submitted fields.
    const updates = Object.keys(req.body);

    // Reject requests containing no update information.
    if (updates.length === 0) {
      return res.status(400).json({
        message: "At least one field must be provided"
      });
    }

    // Find fields that are not allowed in task updates.
    const invalidFields = updates.filter(
      (field) => !allowedFields.includes(field)
    );

    // Reject attempts to update unsupported fields.
    if (invalidFields.length > 0) {
      return res.status(400).json({
        message: "Invalid fields",
        fields: invalidFields
      });
    }

    // Ensure the supplied title is a non-empty string.
    if (
      "title" in req.body &&
      (typeof req.body.title !== "string" ||
        !req.body.title.trim())
    ) {
      return res.status(400).json({
        message: "Title must be a non-empty string"
      });
    }

    // Ensure completion status is a Boolean value.
    if (
      "isCompleted" in req.body &&
      typeof req.body.isCompleted !== "boolean"
    ) {
      return res.status(400).json({
        message: "isCompleted must be a boolean"
      });
    }

    // Ensure description is provided as a string.
    if (
      "description" in req.body &&
      typeof req.body.description !== "string"
    ) {
      return res.status(400).json({
        message: "Description must be a string"
      });
    }

    // Update the matching task and return its new version.
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    // Return 404 if the requested task does not exist.
    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    // Return the updated task with HTTP 200.
    res.status(200).json(task);
  } catch (error) {
    // Forward unexpected errors to global error middleware.
    next(error);
  }
};

// DELETE TASK
// Remove a task permanently from MongoDB.
export const deleteTask = async (req, res, next) => {
  try {
    // Validate the task ID before querying the database.
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid task ID"
      });
    }

    // Find the task and delete it from the collection.
    const task = await Task.findByIdAndDelete(req.params.id);

    // Return 404 when the task cannot be found.
    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    // Confirm successful deletion with HTTP 200.
    res.status(200).json({
      message: "Task deleted successfully",
      deletedTask: task
    });
  } catch (error) {
    // Forward unexpected errors to global error middleware.
    next(error);
  }
};