import express from "express";

import {
  createLesson,
  getCourseLessons,
  updateLesson,
  deleteLesson
} from "../controllers/lessonController.js";

import {
  protect,
  authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/:courseId",
  protect,
  authorize("admin", "instructor"),
  createLesson
);

router.get(
  "/:courseId",
  protect,
  getCourseLessons
);

router.put(
  "/:lessonId",
  protect,
  authorize("admin", "instructor"),
  updateLesson
);

router.delete(
  "/:lessonId",
  protect,
  authorize("admin", "instructor"),
  deleteLesson
);

export default router;
