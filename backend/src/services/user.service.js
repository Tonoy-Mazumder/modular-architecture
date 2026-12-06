import User from "../models/user.model.js";

export const createUserService = async (userData) => {
  const user = await User.create(userData);
  return user;
};

export const getAllUserService = async () => {
  const allUser = await User.find({});
  return allUser;
};
export const getSingleUserService = async (userId) => {
  const singleUser = await User.findById(userId);
  return singleUser;
};

export const updateSingleUserService = async (userId,updatedUserData) =>{
    const updateUser = await User.findByIdAndUpdate(userId,updatedUserData,{new:true})
    return updateUser
}

export const deleteUserService = async (userId) => {
  const deleteUser = await User.deleteOne({ _id: userId });
  return deleteUser;
};
