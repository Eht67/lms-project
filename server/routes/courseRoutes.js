import express from "express";

import courseController from "../controllers/courseController.js";

import {
  protect,
  authorize
} from "../middleware/authMiddleware.js";
const router = express.Router();

router.get("/", courseController.getCourses);

router.post(
  "/",
  protect,
  authorize("instructor", "admin"),
  courseController.createCourse,
);

router.put(
  "/:id",
  protect,
  authorize("instructor", "admin"),
  courseController.updateCourse,
);

router.delete(
  "/:id",
  protect,
  authorize("instructor", "admin"),
  courseController.deleteCourse,
);

export default router;
