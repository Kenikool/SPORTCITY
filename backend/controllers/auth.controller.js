import { User } from "../models/user.model.js";

export const authCallback = async (req, res, next) => {
  try {
    const { id, firstName, lastName, imageUrl } = req.body;

    const user = await User.findOne({ clerkId: id });
    if (!user) {
      await User.create({
        clerkId: id,
        fullName: `${firstName} ${lastName}`,
      });
    }
    res.status(200).json({
      success: true,
    });
  } catch (error) {
    if (error.code === 11000 && error.keyPattern && error.keyPattern.clerkId) {
      return res
        .status(200)
        .json({ success: true, message: "User already exists." });
    }
    console.log("Eror in auth callback", error);
    next(error);
  }
};
