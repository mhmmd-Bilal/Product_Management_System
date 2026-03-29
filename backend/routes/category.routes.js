import express from "express";
import {
  createCategory,
  getAllCategories
} from "../controllers/category.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", protect, createCategory);   // create category (protected)
router.get("/", getAllCategories);           // get all categories

export default router;
