import mongoose from "mongoose";

const lessonSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    description: {
      type: String
    },

    videoUrl: {
      type: String
    },

    content: {
      type: String
    },

    duration: {
      type: Number
    },

    order: {
      type: Number,
      default: 0
    },

    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model(
  "Lesson",
  lessonSchema
);
