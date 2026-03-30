import CategoryModel from "../models/categoryModel.js";
import expressAsyncHandler from "express-async-handler";


// @desc    Create Category
// @route   POST /api/categories
// @access  Protected
export const createCategory = expressAsyncHandler(async (req, res) => {
  const { name } = req.body;

  // Validation
  if (!name) {
    res.status(400);
    throw new Error("Category name is required");
  }

  // Check existing
  const existing = await CategoryModel.findOne({ name });
  if (existing) {
    res.status(400);
    throw new Error("Category already exists");
  }

  // Create
  const category = await CategoryModel.create({
    name,
    createdBy: req.user._id, // 🔥 fixed (more reliable)
  });

  res.status(201).json({
    success: true,
    message: "Category created successfully",
    data: category,
  });
});


// @desc    Get All Categories
// @route   GET /api/categories
// @access  Public
export const getAllCategories = expressAsyncHandler(async (req, res) => {
  const categories = await CategoryModel.aggregate([
    {
      $lookup: {
        from: "subcategories",
        localField: "_id",
        foreignField: "category",
        as: "subCategories",
      },
    },
    {
      $addFields: {
        subCategoryCount: { $size: "$subCategories" },
      },
    },
    {
      $sort: { createdAt: -1 },
    },
  ]);

  res.status(200).json({
    success: true,
    count: categories.length,
    data: categories,
  });
});