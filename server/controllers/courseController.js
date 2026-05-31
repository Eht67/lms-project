import Course from "../models/Course.js";

import asyncHandler from "../utils/asyncHandler.js";

/* GET COURSES */
const getCourses = asyncHandler(async (req, res) => {
  const courses = await Course.find()
    .populate("instructor", "name email");

  res.json(courses);
});

/* CREATE COURSE */
const createCourse = asyncHandler(async (req, res) => {
  const {
    title,
    description,
    category,
    price
  } = req.body;

  if (!title || !description || !category) {
    res.status(400);
    throw new Error("Please provide all required fields");
  }

  const course = await Course.create({
    title,
    description,
    category,
    price,
    instructor: req.user._id
  });

  res.status(201).json({
    success: true,
    message: "Course created successfully",
    course
  });
});

/* UPDATE COURSE */
const updateCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    res.status(404);
    throw new Error("Course not found");
  }

  course.title =
    req.body.title || course.title;

  course.description =
    req.body.description || course.description;

  course.category =
    req.body.category || course.category;

  course.price =
    req.body.price || course.price;

  const updatedCourse = await course.save();

  res.json({
    success: true,
    message: "Course updated successfully",
    course: updatedCourse
  });
});

/* DELETE COURSE */
const deleteCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    res.status(404);
    throw new Error("Course not found");
  }

  await course.deleteOne();

  res.json({
    success: true,
    message: "Course deleted successfully"
  });
});

export default {
  getCourses,
  createCourse,
  updateCourse,
  deleteCourse
};
