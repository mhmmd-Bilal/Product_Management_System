import React, { useState, useEffect } from "react";
import AddCategoryModal from "../../components/AddCategoryModal";
import AddSubCategoryModal from "../../components/AddSubCategoryModal";
import { useGetCategoriesQuery } from "../../redux/categoryApiSlice";
import AddProductModal from "../../components/AddProductModal";
import { useGetProductsQuery } from "../../redux/productApiSlice";
import { useNavigate } from "react-router-dom";
import { Heart, ShoppingCart, ChevronRight, ChevronDown } from "lucide-react";
import {
  useToggleWishlistMutation,
  useGetWishlistQuery,
} from "../../redux/wishlistApiSlice";

function StarRating({ filled = 0 }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          width="14"
          height="14"
          viewBox="0 0 20 20"
          fill={s <= filled ? "#FBBF24" : "#D1D5DB"}
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Dashboard() {
  const [openCategory, setOpenCategory] = useState(null);
  const [activePage, setActivePage] = useState(1);
  const [searchValue, setSearchValue] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [showAddSubCategory, setShowAddSubCategory] = useState(false);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showWishlistSidebar, setShowWishlistSidebar] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubCategory, setSelectedSubCategory] = useState("");

  const navigate = useNavigate();

  const { data: wishlistData } = useGetWishlistQuery();
  const [toggleWishlist] = useToggleWishlistMutation();

  const wishlistIds = wishlistData?.data?.map((item) => item.product._id) || [];

  const { data } = useGetCategoriesQuery();
  const categories = data?.data || [];

  // search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchValue);
      setActivePage(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchValue]);

  const { data: productData } = useGetProductsQuery({
    search: debouncedSearch,
    category: selectedCategory,
    subCategory: selectedSubCategory,
    page: activePage,
    limit: 3,
  });

  const products = productData?.data || [];
  const total = productData?.total || 0;
  const limit = 3;
  const totalPages = Math.ceil(total / limit);
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activePage]);

  return (
    <div
      className="min-h-screen bg-white"
      style={{ fontFamily: "'Segoe UI', sans-serif" }}
    >
      {showAddCategory && (
        <AddCategoryModal onClose={() => setShowAddCategory(false)} />
      )}
      {showAddSubCategory && (
        <AddSubCategoryModal onClose={() => setShowAddSubCategory(false)} />
      )}
      {showAddProduct && (
        <AddProductModal onClose={() => setShowAddProduct(false)} />
      )}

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
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Search any things"
            className="flex-1 px-4 py-2 text-sm text-gray-700 outline-none bg-transparent"
          />
          <button
            onClick={() => {
              setDebouncedSearch(searchValue);
              setActivePage(1);
            }}
            className="bg-amber-400 hover:bg-amber-500 text-white text-sm font-semibold px-6 py-2 transition-colors"
          >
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

      {/* BODY */}
      <div className="flex">
        {/* SIDEBAR */}
        <aside className="w-55 bg-white px-5 py-6">
          <div className="flex items-center gap-1 text-gray-500 mb-5 text-sm">
            <span>Home</span>
            <ChevronRight />
          </div>

          <h2 className="font-bold mb-3 text-sm">Categories</h2>

          <ul className="text-sm">
            <li
              className="font-semibold mb-2 cursor-pointer"
              onClick={() => {
                setSelectedCategory("");
                setSelectedSubCategory("");
                setActivePage(1);
              }}
            >
              All categories
            </li>

            {categories.map((cat) => (
              <li key={cat._id} className="mb-2">
                <button
                  onClick={() =>
                    setOpenCategory(openCategory === cat._id ? null : cat._id)
                  }
                  className="flex justify-between w-full mb-2 cursor-pointer"
                >
                  <span>{cat.name}</span>
                  <ChevronDown />
                </button>

                {openCategory === cat._id && (
                  <div className="pl-2 flex flex-col gap-1">
                    {cat.subCategories?.map((sub) => (
                      <label key={sub._id} className="flex gap-2">
                        <input
                          type="checkbox"
                          checked={selectedSubCategory === sub._id}
                          onChange={() => {
                            setSelectedCategory(cat._id);
                            setSelectedSubCategory(sub._id);
                            setActivePage(1);
                          }}
                        />
                        <span>{sub.name}</span>
                      </label>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </aside>

        {/* MAIN */}
        <main className="flex-1 px-8 py-6">
          {/* Action buttons */}
          <div className="flex justify-end gap-3 mb-5">
            {["Add category", "Add sub category", "Add product"].map(
              (btn, i) => (
                <button
                  key={i}
                  onClick={() => {
                    if (btn === "Add category") setShowAddCategory(true);
                    if (btn === "Add sub category") setShowAddSubCategory(true);
                    if (btn === "Add product") setShowAddProduct(true);
                  }}
                  className="bg-amber-400 hover:bg-amber-500 text-white font-semibold rounded-full px-5 py-2 transition-colors"
                  style={{ fontSize: 13 }}
                >
                  {btn}
                </button>
              ),
            )}
          </div>

          {/* Product grid */}
          <div className="grid grid-cols-3 gap-4">
            {products.map((item, i) => {
              return (
                <div
                  key={i}
                  className="bg-white rounded-br-lg p-5 relative shadow-sm border border-gray-200 cursor-pointer"
                >
                  {/* Heart */}
                  <button
                    onClick={() => toggleWishlist(item._id)}
                    className="absolute top-2.5 right-2.5 w-10 h-10 rounded-full border border-gray-200 bg-gray-50 flex items-center justify-center hover:border-gray-300 transition-colors"
                  >
                    <Heart
                      size={15}
                      color={
                        wishlistIds.includes(item._id) ? "#EF4444" : "#9CA3AF"
                      }
                      fill={wishlistIds.includes(item._id) ? "#EF4444" : "none"}
                    />
                  </button>

                  {/* Image */}
                  <div
                    className="flex justify-center items-center h-32"
                    onClick={() => navigate(`/product/${item._id}`)}
                  >
                    <img
                      src={item.images?.[0]}
                      alt={item.title}
                      className="h-32 object-contain rounded"
                    />
                  </div>

                  {/* Name */}
                  <h3
                    className="font-semibold text-blue-700 mt-3 mb-1"
                    style={{ fontSize: 13 }}
                    onClick={() => navigate(`/product/${item._id}`)}
                  >
                    {item.title}
                  </h3>

                  {/* Price */}
                  <p
                    className="text-gray-700 mb-2"
                    style={{ fontSize: 13 }}
                    onClick={() => navigate(`/product/${item._id}`)}
                  >
                    ₹ {item.variants?.[0]?.price || 0}
                  </p>

                  {/* Stars */}
                  <StarRating filled={0} />
                </div>
              );
            })}
          </div>

          {/* Pagination */}
          <div
            className="flex justify-between items-center mt-7 text-gray-500"
            style={{ fontSize: 13 }}
          >
            <span>
              {(activePage - 1) * limit + 1} -{" "}
              {Math.min(activePage * limit, total)} of {total} items
            </span>

            <div className="flex items-center gap-1.5">
              {pages.map((p, i) => (
                <button
                  key={i}
                  onClick={() => typeof p === "number" && setActivePage(p)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                    p === activePage
                      ? "bg-amber-400 text-white font-bold"
                      : "text-gray-700 hover:bg-gray-300"
                  } ${typeof p !== "number" ? "cursor-default" : "cursor-pointer"}`}
                  style={{ fontSize: 13 }}
                >
                  {p}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 text-gray-500"></div>
          </div>
        </main>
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
                  className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-gray-400 hover:border-red-400 hover:text-red-500 transition-colors shrink-0"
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
