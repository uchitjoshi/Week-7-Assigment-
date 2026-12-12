// Uchit Joshi

// Import Mongoose to define the task schema and model.
import mongoose from "mongoose";

// Define the structure and validation rules for a task.
const taskSchema = new mongoose.Schema(
  {
    // Task title is required, trimmed, and limited to 100 characters.
    title: {
      type: String,
      required: [true, "Task title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"]
    },

    // Optional description providing additional task details.
    description: {
      type: String,
      trim: true,
      default: ""
    },

    // Indicates whether the task has been completed.
    isCompleted: {
      type: Boolean,
      default: false
    },

    // Optional deadline for completing the task.
    dueDate: {
      type: Date,
      default: null
    }
  },
  {
    // Automatically generate createdAt and updatedAt timestamps.
    timestamps: true
  }
);

// Create the Task model using the defined schema.
const Task = mongoose.model("Task", taskSchema);

// Export the Task model for database operations.
export default Task;