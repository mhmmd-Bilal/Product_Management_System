import { useState } from "react";
import { useGetCategoriesQuery } from "../redux/categoryApiSlice";
import {
  useCreateSubCategoryMutation,
  useGetSubCategoriesQuery,
} from "../redux/subCategoryApiSlice";
import { toast } from "react-toastify";

function AddSubCategoryModal({ onClose }) {
  const [selectedCategory, setSelectedCategory] = useState({});
  const [subCategoryName, setSubCategoryName] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const { data } = useGetCategoriesQuery();
  const [addSubCategory] = useCreateSubCategoryMutation();

  console.log(data);

  // ✅ Extract categories safely
  const categories = data?.data || [];

  const addSubCategoryHandler = async () => {
    try {
      await addSubCategory({
        name: subCategoryName,
        category: selectedCategory?.id,
      }).unwrap();
      toast.success("Sub Category Added");
      onClose();
    } catch (error) {
      toast.error(error?.data?.message || error?.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-transparent bg-opacity-30 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal box */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-[420px] px-10 py-10 flex flex-col items-center gap-6 z-10">
        {/* Title */}
        <h2 className="text-xl font-bold text-gray-800 tracking-wide">
          Add Sub Category
        </h2>

        {/* Category dropdown */}
        <div className="relative w-full">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="w-full border border-gray-300 rounded-full px-5 py-3 text-sm text-left flex items-center justify-between outline-none focus:border-amber-400 transition-colors bg-white"
          >
            <span
              className={
                selectedCategory?.id ? "text-gray-700" : "text-gray-400"
              }
            >
              {selectedCategory?.name || "Select category"}
            </span>

            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#9CA3AF"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          {dropdownOpen && (
            <ul className="absolute top-full mt-1 left-0 w-full bg-white border border-gray-200 rounded-xl shadow-lg z-20 overflow-hidden">
              {categories.map((cat) => (
                <li
                  key={cat._id}
                  onClick={() => {
                    setSelectedCategory({ id: cat._id, name: cat.name });
                    setDropdownOpen(false);
                  }}
                  className="px-5 py-2.5 text-sm text-gray-700 hover:bg-amber-50 cursor-pointer transition-colors"
                >
                  {cat.name}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Sub category name input */}
        <input
          type="text"
          value={subCategoryName}
          onChange={(e) => setSubCategoryName(e.target.value)}
          placeholder="Enter sub category name"
          className="w-full border border-gray-300 rounded-xl px-5 py-3.5 text-sm text-gray-500 placeholder-gray-400 outline-none focus:border-amber-400 transition-colors"
        />

        {/* Buttons */}
        <div className="flex items-center gap-4 mt-1">
          <button
            onClick={addSubCategoryHandler}
            className="bg-amber-400 hover:bg-amber-500 text-white font-bold text-sm px-10 py-2.5 rounded-lg transition-colors tracking-widest"
          >
            ADD
          </button>

          <button
            onClick={onClose}
            className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold text-sm px-6 py-2.5 rounded-lg transition-colors tracking-widest"
          >
            DISCARD
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddSubCategoryModal;
