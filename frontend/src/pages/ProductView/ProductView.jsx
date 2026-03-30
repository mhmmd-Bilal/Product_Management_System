import React, { useState, useEffect } from "react";
import { Heart, Minus, Plus, ShoppingCart } from "lucide-react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useGetSingleProductQuery } from "../../redux/productApiSlice";
import {
  useToggleWishlistMutation,
  useGetWishlistQuery,
} from "../../redux/wishlistApiSlice";
import { useDispatch, useSelector } from "react-redux";
import { useLogoutMutation } from "../../redux/authApiSlice";
import { toast } from "react-toastify";
import { logout } from "../../redux/authSlice";
import Loader from "../../components/Loader";

function ProductView() {
  const { id } = useParams();
  const { data, isLoading } = useGetSingleProductQuery(id);

  const { userInfo } = useSelector((state) => state.auth);
  const [showWishlistSidebar, setShowWishlistSidebar] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [logoutUser] = useLogoutMutation();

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

  const logoutHandler = async () => {
    try {
      await logoutUser().unwrap();
      await dispatch(logout());
      toast.success("Logout Success");
      navigate("/");
    } catch (error) {
      toast.error(error?.data?.message || error?.message);
    }
  };

  useEffect(() => {
    if (!userInfo) {
      navigate("/");
    }
  }, []);

  if (isLoading) return <Loader/>
  if (!product) return <p>No product found</p>;

  return (
    <div className="min-h-screen">
      {/* HEADER */}
      <header
        className="flex items-center justify-between px-8 py-3.5"
        style={{ backgroundColor: "#003F62" }}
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
          <div
            className="relative cursor-pointer"
            onClick={() => setShowWishlistSidebar(true)}
          >
            <Heart size={20} color="white" />
            <span
              className="absolute -top-1.5 -right-1.5 bg-amber-400 text-white rounded-full flex items-center justify-center font-bold"
              style={{ width: 14, height: 14, fontSize: 9 }}
            >
              {wishlistIds?.length}
            </span>
          </div>

          <span className="text-sm cursor-pointer">{userInfo?.name}</span>

          <button onClick={logoutHandler} className="text-sm cursor-pointer">
            logout
          </button>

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
              <img src={mainImage} alt="" className="h-50 object-contain" />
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

      {/* OVERLAY */}
      {showWishlistSidebar && (
        <div
          className="fixed inset-0 bg-black/30 z-40"
          onClick={() => setShowWishlistSidebar(false)}
        />
      )}

      {/* WISHLIST SIDEBAR */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl transform transition-transform duration-300 z-50 flex flex-col ${
          showWishlistSidebar ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div
          className="flex items-center justify-between px-4 py-3.5"
          style={{ backgroundColor: "#003F62" }}
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center">
              <Heart size={14} color="white" fill="white" />
            </div>
            <span className="text-white font-semibold text-base">Items</span>
          </div>
          <button
            onClick={() => setShowWishlistSidebar(false)}
            className="text-white hover:text-gray-200"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* Sidebar Items */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          {wishlistData?.data?.length > 0 ? (
            wishlistData.data.map((item) => (
              <div
                key={item.product._id}
                className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl p-3 shadow-sm"
              >
                {/* Product Image */}
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.title}
                    className="w-14 h-14 object-contain"
                  />
                </div>

                {/* Product Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">
                    {item.product.title}
                  </p>
                  <p className="text-sm font-semibold text-gray-700 mt-0.5">
                    ${item.product.variants[0]?.price}
                  </p>
                  {/* Star Rating */}
                  <div className="flex items-center gap-0.5 mt-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="#D1D5DB"
                        stroke="#D1D5DB"
                        strokeWidth="1"
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    ))}
                  </div>
                </div>

                {/* Remove Button */}
                <button
                  className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-gray-400 hover:border-red-400 hover:text-red-500 transition-colors shrink-0 cursor-pointer"
                  onClick={() => toggleWishlist(item.product._id)}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center h-full gap-3 text-gray-400">
              <Heart size={40} strokeWidth={1.5} />
              <p className="text-sm">No items in wishlist</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductView;
