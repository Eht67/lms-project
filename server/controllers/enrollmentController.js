import Enrollment from "../models/Enrollment.js";
import Lesson from "../models/Lesson.js";
import asyncHandler from "../utils/asyncHandler.js";

/* ENROLL COURSE */
const enrollCourse = asyncHandler(async (req, res) => {
  const { courseId } = req.body;

  const existingEnrollment =
    await Enrollment.findOne({
      student: req.user._id,
      course: courseId
    });

  if (existingEnrollment) {
    res.status(400);
    throw new Error("Already enrolled");
  }

  const enrollment = await Enrollment.create({
    student: req.user._id,
    course: courseId
  });

  res.status(201).json({
    success: true,
    message: "Enrollment successful",
    enrollment
  });
});

/* GET MY COURSES */
const getMyCourses = asyncHandler(async (req, res) => {
  const courses = await Enrollment.find({
    student: req.user._id
  }).populate("course");

  res.json(courses);
});

const completeLesson = asyncHandler(
  async (req, res) => {
    const lesson = await Lesson.findById(
      req.params.lessonId
    );

    if (!lesson) {
      res.status(404);
      throw new Error("Lesson not found");
    }

    const enrollment =
      await Enrollment.findOne({
        student: req.user._id,
        course: lesson.course
      });

    if (!enrollment) {
      res.status(404);
      throw new Error(
        "Enrollment not found"
      );
    }

    const alreadyCompleted =
      enrollment.completedLessons.includes(
        lesson._id
      );

    if (!alreadyCompleted) {
      enrollment.completedLessons.push(
        lesson._id
      );
    }

    const totalLessons =
      await Lesson.countDocuments({
        course: lesson.course
      });

    enrollment.progress = Math.round(
      (enrollment.completedLessons.length /
        totalLessons) *
        100
    );

    enrollment.lastAccessed =
      new Date();

    await enrollment.save();

    res.json({
      success: true,
      progress:
        enrollment.progress
    });
  }
);

export default {
  enrollCourse,
  getMyCourses,
  completeLesson
};
