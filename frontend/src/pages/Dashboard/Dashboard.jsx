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
    limit: 6,
  });

  const products = productData?.data || [];
  const total = productData?.total || 0;
  const limit = 6;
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
        style={{ backgroundColor: "#0B4A5A" }}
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

      {/* BODY */}
      <div className="flex">
        {/* SIDEBAR */}
        <aside className="w-[220px] bg-white px-5 py-6">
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
                            setSelectedCategory(cat._id); // ✅ ADD THIS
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
                  className={`bg-white rounded-br-lg p-5 relative shadow-sm border border-gray-200 cursor-pointer`}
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

            <div className="flex items-center gap-1.5 text-gray-500">
              <span>Show</span>
              <span className="text-amber-400 font-semibold">10 rows</span>
              <ChevronDown />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
