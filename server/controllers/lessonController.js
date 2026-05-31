import asyncHandler from "express-async-handler";

import Course from "../models/Course.js";

import Lesson from "../models/Lesson.js";

export const createLesson =
  asyncHandler(async (req, res) => {
    const {
      title,
      description,
      videoUrl,
      content,
      duration,
      order
    } = req.body;

    const course = await Course.findById(
      req.params.courseId
    );

    if (!course) {
      res.status(404);

      throw new Error(
        "Course not found"
      );
    }

    if (
      course.instructor.toString() !==
        req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      res.status(403);

      throw new Error(
        "Not authorized"
      );
    }

    const lesson = await Lesson.create({
      title,
      description,
      videoUrl,
      content,
      duration,
      order,
      course: course._id
    });

    course.lessons.push(lesson._id);

    await course.save();

    res.status(201).json({
      success: true,
      lesson
    });
  });

export const getCourseLessons =
  asyncHandler(async (req, res) => {
    const lessons = await Lesson.find({
      course: req.params.courseId
    }).sort({ order: 1 });

    res.json({
      success: true,
      lessons
    });
  });

export const updateLesson =
  asyncHandler(async (req, res) => {
    const lesson = await Lesson.findById(
      req.params.lessonId
    );

    if (!lesson) {
      res.status(404);

      throw new Error(
        "Lesson not found"
      );
    }

    lesson.title =
      req.body.title || lesson.title;

    lesson.description =
      req.body.description ||
      lesson.description;

    lesson.videoUrl =
      req.body.videoUrl ||
      lesson.videoUrl;

    lesson.content =
      req.body.content ||
      lesson.content;

    await lesson.save();

    res.json({
      success: true,
      lesson
    });
  });

export const deleteLesson =
  asyncHandler(async (req, res) => {
    const lesson = await Lesson.findById(
      req.params.lessonId
    );

    if (!lesson) {
      res.status(404);

      throw new Error(
        "Lesson not found"
      );
    }

    await Course.findByIdAndUpdate(
      lesson.course,
      {
        $pull: {
          lessons: lesson._id
        }
      }
    );

    await lesson.deleteOne();

    res.json({
      success: true,
      message:
        "Lesson deleted successfully"
    });
  });


