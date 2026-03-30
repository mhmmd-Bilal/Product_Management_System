import ProductModel from "../models/productModel.js";
import expressAsyncHandler from "express-async-handler";
import mongoose from "mongoose";

export const createProduct = expressAsyncHandler(async (req, res) => {
  let { title, description, category, subCategory, variants } = req.body;

  if (variants) {
    variants = JSON.parse(variants);
  }

  if (!variants || variants.length === 0) {
    return res.status(400).json({
      success: false,
      message: "At least one variant is required",
    });
  }

  const product = await ProductModel.create({
    title,
    description,
    category,
    subCategory,
    variants,
    images: req.files?.map((file) => file.path) || [],
    createdBy: req.user._id,
  });

  res.status(201).json({
    success: true,
    message: "Product created successfully",
    data: product,
  });
});

export const getProducts = expressAsyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 10,
    search = "",
    subCategory,
    category,
  } = req.query;

  const matchStage = {};

  if (search) {
    matchStage.title = { $regex: search, $options: "i" };
  }

  if (category) {
    matchStage.category = new mongoose.Types.ObjectId(category);
  }

  if (subCategory) {
    matchStage.subCategory = new mongoose.Types.ObjectId(subCategory);
  }

  const pipeline = [
    { $match: matchStage },

    // join category
    {
      $lookup: {
        from: "categories",
        localField: "category",
        foreignField: "_id",
        as: "category",
      },
    },
    { $unwind: "$category" },

    // join subcategory
    {
      $lookup: {
        from: "subcategories",
        localField: "subCategory",
        foreignField: "_id",
        as: "subCategory",
      },
    },
    { $unwind: "$subCategory" },

    // pagination
    { $skip: (page - 1) * limit },
    { $limit: Number(limit) },
  ];

  const products = await ProductModel.aggregate(pipeline);

  const total = await ProductModel.countDocuments(matchStage);

  res.status(200).json({
    success: true,
    total,
    page: Number(page),
    data: products,
  });
});

export const getSingleProduct = expressAsyncHandler(async (req, res) => {
  const { id } = req.params;

  const product = await ProductModel.findById(id)
    .populate("category")
    .populate("subCategory");

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  res.status(200).json({
    success: true,
    data: product,
  });
});

export const updateProduct = expressAsyncHandler(async (req, res) => {
  const { id } = req.params;

  const updatedData = {
    ...req.body,
  };

  if (req.files) {
    updatedData.images = req.files.map((file) => file.path);
  }

  const product = await ProductModel.findByIdAndUpdate(id, updatedData, {
    new: true,
  });

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Product updated successfully",
    data: product,
  });
});

export const deleteProduct = expressAsyncHandler(async (req, res) => {
  const { id } = req.params;

  const product = await ProductModel.findByIdAndDelete(id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Product deleted successfully",
  });
});
