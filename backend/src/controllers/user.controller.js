import {
  createUserService,
  deleteUserService,
  getAllUserService,
  getSingleUserService,
  updateSingleUserService,
} from "../services/user.service.js";

export const createUser = async (req, res) => {
  try {
    const user = await createUserService(req.body);
    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: user,
    });
  }  catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This email already exists",
      });
    }

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getAllUser = async (req, res) => {
  try {
    const allUser = await getAllUserService();
    res.status(200).json({
      success: true,
      TotalUsers: allUser.length,
      data: allUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "not successfull",
    });
    console.log("error");
  }
};

export const getSingleUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const singleUserData = await getSingleUserService(userId);
    if (!singleUserData) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    res.status(200).json({
      success: true,

      data: singleUserData,
    });
  } catch (error) {}
};

export const updateSingleUser = async (req, res) => {
  try {
    const id = req.params.id;
    const userData = req.body;

    const updateUser = await updateSingleUserService(id, userData);

    if (!updateUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updateUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;

    const deleteUserData = await deleteUserService(id);

    if (!deleteUserData) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Successfully deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
