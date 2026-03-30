import express from "express";
import {
  createProduct,
  getProducts,
  getSingleProduct
} from "../controllers/product.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import {ProductStorage} from "../middlewares/upload.middleware.js";

const router = express.Router();

// Create product 
router.post("/", protect, ProductStorage.array("images", 5), createProduct);

// Get all products
router.get("/", getProducts);

// Get single product
router.get("/:id", getSingleProduct);

export default router;