import express from "express";
import { protectRoute, requireAdmin } from "../middleware/auth.middleware.js";
import { getMessages } from "../controllers/user.controller.js";

const router = express.Router();
router.get("/", protectRoute, getMessages);
router.get("/messages/:userId", protectRoute, getMessages);
router.get("/users", async (req, res, next) => {
  try {
    const users = await User.find({});
  } catch (error) {}
});
export default router;
