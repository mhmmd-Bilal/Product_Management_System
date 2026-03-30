import { useState } from "react";
import {
  useCreateCategoryMutation,
  useGetCategoriesQuery,
} from "../redux/categoryApiSlice";
import { toast } from "react-toastify";

function AddCategoryModal({ onClose }) {
  const [categoryName, setCategoryName] = useState("");

  const [createCategory, { isLoading }] = useCreateCategoryMutation();
  const { data, refetch } = useGetCategoriesQuery();

  const handleAddCategory = async () => {
    if (!categoryName.trim()) {
      return toast.error("Category name is required");
    }

    try {
      const res = await createCategory({ name: categoryName }).unwrap();
      toast.success(res.message || "Category added successfully");

      setCategoryName("");
      refetch();
      onClose();
    } catch (error) {
      toast.error(error?.data?.message || "Failed to add category");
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
      <div className="relative bg-white rounded-2xl shadow-2xl w-90 px-8 py-8 flex flex-col items-center gap-6 z-10">
        {/* Title */}
        <h2 className="text-xl font-semibold text-gray-800 tracking-wide">
          Add Category
        </h2>

        {/* Input */}
        <input
          type="text"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          placeholder="Enter category name"
          className="w-full border border-gray-300 rounded-full px-5 py-3 text-sm text-gray-500 placeholder-gray-400 outline-none focus:border-amber-400 transition-colors"
        />

        {/* Buttons */}
        <div className="flex items-center gap-4">
          <button
            onClick={handleAddCategory}
            disabled={isLoading}
            className="bg-amber-400 hover:bg-amber-500 text-white font-bold text-sm px-8 py-2.5 rounded transition-colors tracking-wide disabled:opacity-50"
          >
            {isLoading ? "ADDING..." : "ADD"}
          </button>

          <button
            onClick={onClose}
            className="text-gray-600 hover:text-gray-800 font-bold text-sm px-4 py-2.5 transition-colors tracking-wide"
          >
            DISCARD
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddCategoryModal;
