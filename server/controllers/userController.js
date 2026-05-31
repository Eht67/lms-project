import User from "../models/User.js";

import asyncHandler from "../utils/asyncHandler.js";

/* GET USERS */
const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find()
    .select("-password");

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
    message: "User deleted successfully"
  });
});

export default {
  getUsers,
  deleteUser
};
