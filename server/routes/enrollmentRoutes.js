import express from "express";

import enrollmentController from "../controllers/enrollmentController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, enrollmentController.enrollCourse);

router.get("/my-courses", protect, enrollmentController.getMyCourses);

router.put(
  "/complete-lesson/:lessonId",
  protect,
  enrollmentController.completeLesson,
);

export default router;
