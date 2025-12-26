import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["active", "completed"],
      default: "active",
    },
    completeAt: {
      type: Date,
      default: null,
    },
    category: {
      type: String,
      enum: ["study", "exercise", "work", "personal", "shopping", "other"],
      required: true,
      default: "other",
    },
  },
  {
    timestamps: true,
  }
);

const Task = mongoose.model("Task", taskSchema);
export default Task;
