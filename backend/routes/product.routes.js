import express from "express";
import {
  createProduct,
  getProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct
} from "../controllers/product.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import {ProductStorage} from "../middlewares/upload.middleware.js";

const router = express.Router();

// Create product (with images)
router.post("/", protect, ProductStorage.array("images", 5), createProduct);

// Get all products (search + filter + pagination)
router.get("/", getProducts);

// Get single product
router.get("/:id", getSingleProduct);

// Update product
router.put("/:id", protect, ProductStorage.array("images", 5), updateProduct);

// Delete product
router.delete("/:id", protect, deleteProduct);

export default router;