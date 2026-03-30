import expressAsyncHandler from "express-async-handler";
import SubCategoryModel from "../models/subCategoryModel.js";
import mongoose from "mongoose";


// @desc    Create SubCategory
// @route   POST /api/subcategories
// @access  Protected
export const createSubCategory = expressAsyncHandler(async (req, res) => {
  console.log(req.body)
  const { name, category } = req.body;

  // Validation
  if (!name || !category) {
    res.status(400);
    throw new Error("Name and category are required");
  }

  // Prevent duplicate under same category
  const existing = await SubCategoryModel.findOne({ name, category });
  if (existing) {
    res.status(400);
    throw new Error("Subcategory already exists under this category");
  }

  const subCategory = await SubCategoryModel.create({
    name,
    category,
  });

  res.status(201).json({
    success: true,
    message: "Subcategory created successfully",
    data: subCategory,
  });
});


// @desc    Get SubCategories by Category
// @route   GET /api/subcategories/:categoryId
// @access  Public
export const getSubCategories = expressAsyncHandler(async (req, res) => {
  const { categoryId } = req.params;

  // Validate ObjectId
  if (!mongoose.Types.ObjectId.isValid(categoryId)) {
    res.status(400);
    throw new Error("Invalid category ID");
  }

  const subCategories = await SubCategoryModel.aggregate([
    {
      $match: {
        category: new mongoose.Types.ObjectId(categoryId),
      },
    },
    {
      $lookup: {
        from: "categories",
        localField: "category",
        foreignField: "_id",
        as: "category",
      },
    },
    {
      $unwind: "$category",
    },
    {
      $project: {
        name: 1,
        createdAt: 1,
        updatedAt: 1,
        "category._id": 1,
        "category.name": 1,
      },
    },
    {
      $sort: { createdAt: -1 },
    },
  ]);

  res.status(200).json({
    success: true,
    count: subCategories.length,
    data: subCategories,
  });
});