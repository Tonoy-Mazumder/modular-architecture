import { Router } from "express";
import {
  createUser,
  deleteUser,
  getAllUser,
  getSingleUser,
  updateSingleUser,
} from "../controllers/user.controller.js";
import { createUserValidator } from "../validators/user.validator.js";
import { validate } from "../middlewares/validate.middleware.js";

const router = Router();

router.post("/",createUserValidator,validate, createUser);
router.get("/", getAllUser);
router.get('/:id',getSingleUser)
router.patch("/:id",updateSingleUser)
router.delete("/:id", deleteUser);

export default router;
