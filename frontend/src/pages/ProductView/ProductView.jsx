import React, { useState, useEffect } from "react";
import { Heart, Minus, Plus, ShoppingCart } from "lucide-react";
import { useParams, Link } from "react-router-dom";
import { useGetSingleProductQuery } from "../../redux/productApiSlice";
import {
  useToggleWishlistMutation,
  useGetWishlistQuery,
} from "../../redux/wishlistApiSlice";
import { useSelector } from "react-redux";

function ProductView() {
  const { id } = useParams();
  const { data, isLoading } = useGetSingleProductQuery(id);

  const { userInfo } = useSelector((state) => state.auth);

  const { data: wishlistData } = useGetWishlistQuery();
  const [toggleWishlist] = useToggleWishlistMutation();

  const wishlistIds = wishlistData?.data?.map((item) => item.product._id) || [];

  const product = data?.data;
  const [qty, setQty] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [mainImage, setMainImage] = useState("");

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants?.[0]);
      setMainImage(product.images?.[0]);
    }
  }, [product]);

  if (isLoading) return <p className="p-10">Loading...</p>;
  if (!product) return <p>No product found</p>;

  return (
    <div className="min-h-screen">
      {/* HEADER */}
      <header
        className="flex items-center justify-between px-8 py-3.5"
        style={{ backgroundColor: "#0B4A5A" }}
      >
        {/* Search */}
        <div
          className="flex items-center bg-white rounded-full overflow-hidden shadow-sm"
          style={{ width: 380 }}
        >
          <input
            type="text"
            placeholder="Search any things"
            className="flex-1 px-4 py-2 text-sm text-gray-700 outline-none bg-transparent"
          />
          <button className="bg-amber-400 hover:bg-amber-500 text-white text-sm font-semibold px-6 py-2 transition-colors">
            Search
          </button>
        </div>

        {/* Right */}
        <div className="flex items-center gap-6 text-white">
          {/* Heart */}
          <div className="relative cursor-pointer">
            <Heart size={20} color="white" />
            <span
              className="absolute -top-1.5 -right-1.5 bg-amber-400 text-white rounded-full flex items-center justify-center font-bold"
              style={{ width: 14, height: 14, fontSize: 9 }}
            >
              {wishlistIds?.length}
            </span>
          </div>

          <span className="text-sm cursor-pointer">Sign in</span>

          {/* Cart */}
          <div className="flex items-center gap-1.5 cursor-pointer">
            <div className="relative">
              <ShoppingCart />
              <span
                className="absolute -top-1.5 -right-1.5 bg-amber-400 text-white rounded-full flex items-center justify-center font-bold"
                style={{ width: 14, height: 14, fontSize: 9 }}
              >
                0
              </span>
            </div>
            <span className="text-sm">Cart</span>
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <div className="px-12 py-8">
        <p className="text-sm text-gray-500 mb-6 flex items-center gap-2">
          <Link to="/" className="hover:text-blue-600 cursor-pointer">
            Home
          </Link>

          <span>&gt;</span>

          <span className="text-gray-700 font-medium">
            {product?.title || "Product details"}
          </span>
          <span>&gt;</span>
        </p>

        <div className="flex gap-12">
          {/* LEFT */}
          <div>
            {/* Main Image */}
            <div className="w-150 h-85 bg-white border border-gray-200 rounded-xl flex items-center justify-center">
              <img
                src={mainImage}
                alt=""
                className="h-50 object-contain"
              />
            </div>

            {/* Thumbnails */}
            <div className="w-full flex flex-wrap gap-3 mt-5">
              {product.images?.map((img, i) => (
                <div
                  key={i}
                  onClick={() => setMainImage(img)}
                  className="w-[48%] h-25"
                >
                  <div
                    className={`w-full h-full bg-white border rounded-xl flex items-center justify-center cursor-pointer transition-all
        ${
          mainImage === img
            ? "border-gray-500 ring-2 ring-gray-300"
            : "border-gray-200"
        }`}
                  >
                    <img
                      src={img}
                      alt="product"
                      className="h-17.5 object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex-1 max-w-2xl">
            <h1 className="text-[20px] font-semibold text-[#1F3A5F]">
              {product.title}
            </h1>

            <p className="text-[18px] font-semibold mt-2 text-gray-800">
              $ {selectedVariant?.price || 0}
            </p>

            {/* Availability */}
            <div className="mt-3 text-sm flex items-center gap-2">
              <span className="text-gray-600">Availability:</span>
              <span
                className={`font-medium ${selectedVariant?.quantity > 0 ? "text-green-600" : "text-red-600"}`}
              >
                {selectedVariant?.quantity > 0 ? "✔ In stock" : "Out Of Stock"}
              </span>
            </div>

            <p className="text-xs text-gray-500 mt-1">
              Hurry up! only {selectedVariant?.quantity || 0} product left in
              stock!
            </p>

            <hr className="my-6 border-gray-200" />

            {/* RAM */}
            <div className="mb-5">
              <p className="text-sm mb-2 text-gray-700">Ram:</p>
              <div className="flex gap-3">
                {product.variants?.map((v, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setSelectedVariant(v);
                      setQty(1);
                    }}
                    className={`px-3 py-1 border rounded text-sm ${
                      selectedVariant?.attributes?.ram === v.attributes?.ram
                        ? "bg-gray-300 text-black"
                        : "bg-gray-100"
                    }`}
                  >
                    {v.attributes?.ram}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <p className="text-sm text-gray-700">Quantity :</p>

              <div className="flex items-center border border-gray-300 rounded overflow-hidden">
                <button
                  onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
                  className="px-3 py-1 hover:bg-gray-100"
                >
                  <Minus size={14} />
                </button>

                <span className="px-4 text-sm">{qty}</span>

                <button
                  onClick={() =>
                    setQty(qty < selectedVariant?.quantity ? qty + 1 : qty)
                  }
                  className="px-3 py-1 hover:bg-gray-100"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* BUTTONS */}
            <div className="flex items-center gap-5">
              {userInfo?._id === product?.createdBy && (
                <button className="bg-amber-400 hover:bg-amber-500 text-white px-8 py-3 rounded-full font-semibold">
                  Edit product
                </button>
              )}

              <button className="bg-amber-400 hover:bg-amber-500 text-white px-8 py-3 rounded-full font-semibold">
                Buy it now
              </button>

              <button
                className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300"
                onClick={() => toggleWishlist(id)}
              >
                <Heart
                  color={wishlistIds.includes(id) ? "#EF4444" : "#9CA3AF"}
                  fill={wishlistIds.includes(id) ? "#EF4444" : "none"}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductView;
