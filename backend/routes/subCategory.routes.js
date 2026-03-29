import express from "express";
import {
  createSubCategory,
  getSubCategories
} from "../controllers/subCategory.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", protect, createSubCategory);
router.get("/:categoryId", getSubCategories);

export default router;