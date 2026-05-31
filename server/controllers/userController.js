import User from "../models/User.js";

import asyncHandler from "../utils/asyncHandler.js";

/* GET USERS */
const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select("-password");

  res.json(users);
});

/* DELETE USER */
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  await user.deleteOne();

  res.json({
    success: true,
    message: "User deleted successfully",
  });
});

const getStudentDashboard = asyncHandler(async (req, res) => {
  // This is a placeholder for the actual dashboard data you want to return.
  // You can customize this based on your application's requirements.
  const dashboardData = {
    message: "Welcome to the student dashboard!",
    user: req.user,
  };

  res.json(dashboardData);
});

export default {
  getUsers,
  deleteUser,
  getStudentDashboard,
};
