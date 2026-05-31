import express from "express";
import { protect, authorize } from "../middleware/authMiddleware.js";
import userController from "../controllers/userController.js";

const router = express.Router();

router.get("/", protect, authorize("admin"), userController.getUsers);
router.get("/dashboard", protect, userController.getStudentDashboard);
router.delete("/:id", protect, authorize("admin"), userController.deleteUser);

export default router;
