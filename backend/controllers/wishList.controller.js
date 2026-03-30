import expressAsyncHandler from "express-async-handler";
import Wishlist from "../models/wishlistModel.js";

export const toggleWishlist = expressAsyncHandler(async (req, res) => {
  const { productId } = req.body;
  const userId = req.user._id;

  const exists = await Wishlist.findOne({
    user: userId,
    product: productId,
  });

  if (exists) {
    await exists.deleteOne();
    return res.json({ success: true, message: "Removed from wishlist" });
  }

  await Wishlist.create({
    user: userId,
    product: productId,
  });

  res.json({ success: true, message: "Added to wishlist" });
});

export const getWishlist = expressAsyncHandler(async (req, res) => {
  const userId = req.user._id;

  const wishlist = await Wishlist.find({ user: userId }).populate("product");

  res.json({
    success: true,
    data: wishlist,
  });
});