import { useState, useRef } from "react";
import { useGetCategoriesQuery } from "../redux/categoryApiSlice";
import { useCreateProductMutation } from "../redux/productApiSlice";
import { toast } from "react-toastify";

// ─── Icons ────────────────────────────────────────────────────────────────────

function ChevronLeft() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="#9CA3AF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function ImageIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
      stroke="#D1D5DB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <polyline points="21 15 16 10 5 21" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

// ─── Variant Row ──────────────────────────────────────────────────────────────
// Schema: { attributes: Map<string,string>, price: Number, quantity: Number }
// UI keeps attributes as a flat { ram: "" } object for simplicity.

function VariantRow({ variant, onChange, onRemove }) {
  const changeQuantity = (delta) =>
    onChange({ ...variant, quantity: Math.max(0, variant.quantity + delta) });

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Ram attribute */}
      <div className="flex items-center gap-1.5">
        <span className="text-sm text-gray-500 w-10">Ram:</span>
        <input
          type="text"
          value={variant.attributes?.ram ?? ""}
          placeholder="e.g. 4 GB"
          onChange={(e) =>
            onChange({
              ...variant,
              attributes: { ...variant.attributes, ram: e.target.value },
            })
          }
          className="w-24 border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 outline-none focus:border-amber-400 transition-colors"
        />
      </div>

      {/* Price — number input, no currency symbol stored */}
      <div className="flex items-center gap-1.5">
        <span className="text-sm text-gray-500">Price: $</span>
        <input
          type="number"
          min="0"
          step="0.01"
          value={variant.price}
          placeholder="0.00"
          onChange={(e) =>
            onChange({ ...variant, price: e.target.value })
          }
          className="w-24 border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 outline-none focus:border-amber-400 transition-colors"
        />
      </div>

      {/* Quantity stepper */}
      <div className="flex items-center gap-1.5">
        <span className="text-sm text-gray-500">QTY:</span>
        <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
          <button
            type="button"
            onClick={() => changeQuantity(-1)}
            className="px-2 py-2 text-gray-500 hover:bg-gray-100 transition-colors"
          >
            <ChevronLeft />
          </button>
          <span className="w-8 text-center text-sm text-gray-700 font-medium select-none">
            {variant.quantity}
          </span>
          <button
            type="button"
            onClick={() => changeQuantity(1)}
            className="px-2 py-2 text-gray-500 hover:bg-gray-100 transition-colors"
          >
            <ChevronRightIcon />
          </button>
        </div>
      </div>

      {/* Remove row */}
      <button
        type="button"
        onClick={onRemove}
        className="text-gray-300 hover:text-red-400 transition-colors ml-1 text-xl leading-none"
        title="Remove variant"
      >
        ×
      </button>
    </div>
  );
}

// ─── Main Modal ───────────────────────────────────────────────────────────────

export default function AddProductModal({ onClose }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // category stores the full parent category object { _id, name, subCategories[] }
  const [category, setCategory] = useState(null);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);

  // subCategory stores the full sub-category object { _id, name }
  const [subCategory, setSubCategory] = useState(null);
  const [subCategoryDropdownOpen, setSubCategoryDropdownOpen] = useState(false);

  // variants: local shape { id, attributes: { ram }, price, quantity }
  const [variants, setVariants] = useState([]);

  // images: { file: File, preview: string }
  const [images, setImages] = useState([]);
  const fileRef = useRef();

  // ── API ────────────────────────────────────────────────────────────────────
  const { data: categoryData, isLoading: categoriesLoading } = useGetCategoriesQuery();
  // Expect: { data: [ { _id, name, subCategories: [{ _id, name }] } ] }
  const allCategories = categoryData?.data ?? [];
  const subCategories = category?.subCategories ?? [];

  const [createProduct, { isLoading }] = useCreateProductMutation();

  // ── Variant helpers ────────────────────────────────────────────────────────
  const updateVariant = (id, updated) =>
    setVariants((prev) => prev.map((v) => (v.id === id ? updated : v)));

  const removeVariant = (id) =>
    setVariants((prev) => prev.filter((v) => v.id !== id));

  const addVariant = () =>
    setVariants((prev) => [
      ...prev,
      { id: Date.now(), attributes: { ram: "" }, price: "", quantity: 1 },
    ]);

  // ── Image helpers ──────────────────────────────────────────────────────────
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setImages((prev) => [
      ...prev,
      ...files.map((file) => ({ file, preview: URL.createObjectURL(file) })),
    ]);
    e.target.value = ""; // allow re-selecting same file
  };

  const removeImage = (index) => {
    setImages((prev) => {
      URL.revokeObjectURL(prev[index].preview);
      return prev.filter((_, i) => i !== index);
    });
  };

  // ── Validation ─────────────────────────────────────────────────────────────
  const validate = () => {
    if (!title.trim()) {
      toast.error("Product title is required"); return false;
    }
    if (!category) {
      toast.error("Please select a category"); return false;
    }
    if (!subCategory) {
      toast.error("Please select a sub category"); return false;
    }
    if (variants.length === 0) {
      toast.error("Add at least one variant"); return false;
    }
    for (const v of variants) {
      if (!v.attributes?.ram?.trim()) {
        toast.error("Ram is required for every variant"); return false;
      }
      if (v.price === "" || isNaN(Number(v.price)) || Number(v.price) < 0) {
        toast.error("Enter a valid price for every variant"); return false;
      }
    }
    return true;
  };

  // ── Submit ─────────────────────────────────────────────────────────────────
  const handleAddProduct = async () => {
    if (!validate()) return;

    try {
      const formData = new FormData();

      formData.append("title", title.trim());
      formData.append("description", description.trim());

      // Send ObjectId strings — controller reads req.body.category / subCategory
      formData.append("category", category._id);
      formData.append("subCategory", subCategory._id);

      // Build variant array matching the schema:
      // { attributes: { ram: "4 GB" }, price: 529.99, quantity: 1 }
      const shapedVariants = variants.map(({ attributes, price, quantity }) => ({
        attributes,                   // Map<string,string> — Mongoose accepts plain object
        price: Number(price),         // must be Number, not string
        quantity: Number(quantity),   // field name: quantity (not qty)
      }));
      formData.append("variants", JSON.stringify(shapedVariants));

      // Append each File object under the "images" key (multer array field)
      images.forEach(({ file }) => formData.append("images", file));

      const res = await createProduct(formData).unwrap();
      toast.success(res.message || "Product created successfully");
      onClose();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to create product");
    }
  };

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-transparent bg-opacity-40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal card */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto z-10">
        <div className="px-8 py-8">

          <h2 className="text-xl font-bold text-gray-800 text-center mb-8 tracking-wide">
            Add Product
          </h2>

          <div className="flex flex-col gap-6">

            {/* ── Title ── */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label className="text-sm text-gray-500 w-36 shrink-0">Title :</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter product title"
                className="flex-1 border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-amber-400 transition-colors"
              />
            </div>

            {/* ── Variants ── */}
            <div className="flex flex-col sm:flex-row gap-2">
              <label className="text-sm text-gray-500 w-36 shrink-0 pt-2">Variants :</label>
              <div className="flex-1 flex flex-col gap-3">
                {variants.length === 0 && (
                  <p className="text-xs text-gray-400 italic">No variants yet. Click "Add variants".</p>
                )}
                {variants.map((v) => (
                  <VariantRow
                    key={v.id}
                    variant={v}
                    onChange={(updated) => updateVariant(v.id, updated)}
                    onRemove={() => removeVariant(v.id)}
                  />
                ))}
                <div className="flex justify-end mt-1">
                  <button
                    type="button"
                    onClick={addVariant}
                    className="bg-gray-800 hover:bg-gray-700 text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors"
                  >
                    Add variants
                  </button>
                </div>
              </div>
            </div>

            {/* ── Category ── */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label className="text-sm text-gray-500 w-36 shrink-0">Category :</label>
              <div className="relative flex-1">
                <button
                  type="button"
                  onClick={() => {
                    setCategoryDropdownOpen((o) => !o);
                    setSubCategoryDropdownOpen(false);
                  }}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-left flex items-center justify-between bg-white outline-none focus:border-amber-400 transition-colors"
                >
                  <span className={category ? "text-gray-700" : "text-gray-400"}>
                    {category?.name ?? "Select category"}
                  </span>
                  <ChevronDown />
                </button>
                {categoryDropdownOpen && (
                  <ul className="absolute top-full mt-1 left-0 w-full bg-white border border-gray-200 rounded-xl shadow-lg z-20 overflow-hidden max-h-48 overflow-y-auto">
                    {categoriesLoading ? (
                      <li className="px-4 py-3 text-sm text-gray-400 text-center">Loading...</li>
                    ) : allCategories.length === 0 ? (
                      <li className="px-4 py-3 text-sm text-gray-400 text-center">No categories found</li>
                    ) : (
                      allCategories.map((cat) => (
                        <li
                          key={cat._id}
                          onClick={() => {
                            setCategory(cat);
                            setSubCategory(null); // reset sub when parent changes
                            setCategoryDropdownOpen(false);
                          }}
                          className="px-4 py-2.5 text-sm text-gray-700 hover:bg-amber-50 cursor-pointer transition-colors"
                        >
                          {cat.name}
                        </li>
                      ))
                    )}
                  </ul>
                )}
              </div>
            </div>

            {/* ── Sub Category ── */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label className="text-sm text-gray-500 w-36 shrink-0">Sub category :</label>
              <div className="relative flex-1">
                <button
                  type="button"
                  disabled={!category}
                  onClick={() => {
                    setSubCategoryDropdownOpen((o) => !o);
                    setCategoryDropdownOpen(false);
                  }}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-left flex items-center justify-between bg-white outline-none focus:border-amber-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className={subCategory ? "text-gray-700" : "text-gray-400"}>
                    {subCategory?.name ?? (category ? "Select sub category" : "Select a category first")}
                  </span>
                  <ChevronDown />
                </button>
                {subCategoryDropdownOpen && (
                  <ul className="absolute top-full mt-1 left-0 w-full bg-white border border-gray-200 rounded-xl shadow-lg z-20 overflow-hidden max-h-48 overflow-y-auto">
                    {subCategories.length === 0 ? (
                      <li className="px-4 py-3 text-sm text-gray-400 text-center">No sub categories found</li>
                    ) : (
                      subCategories.map((sub) => (
                        <li
                          key={sub._id}
                          onClick={() => {
                            setSubCategory(sub);
                            setSubCategoryDropdownOpen(false);
                          }}
                          className="px-4 py-2.5 text-sm text-gray-700 hover:bg-amber-50 cursor-pointer transition-colors"
                        >
                          {sub.name}
                        </li>
                      ))
                    )}
                  </ul>
                )}
              </div>
            </div>

            {/* ── Description ── */}
            <div className="flex flex-col sm:flex-row sm:items-start gap-2">
              <label className="text-sm text-gray-500 w-36 shrink-0 pt-2.5">Description :</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter product description"
                rows={3}
                className="flex-1 border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-amber-400 transition-colors resize-none"
              />
            </div>

            {/* ── Upload images ── */}
            <div className="flex flex-col sm:flex-row gap-2">
              <label className="text-sm text-gray-500 w-36 shrink-0 pt-2">Upload image:</label>
              <div className="flex flex-wrap gap-3">
                {images.map(({ preview }, i) => (
                  <div key={i} className="w-24 h-20 rounded-xl border border-gray-200 overflow-hidden relative group">
                    <img src={preview} alt={`preview-${i}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black bg-opacity-50 text-white text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      ×
                    </button>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="w-24 h-20 rounded-xl border-2 border-dashed border-gray-300 hover:border-amber-400 flex flex-col items-center justify-center gap-1 transition-colors"
                >
                  <PlusIcon />
                  <ImageIcon />
                </button>

                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handleImageUpload}
                />
              </div>
            </div>

          </div>

          {/* ── Action buttons ── */}
          <div className="flex justify-end items-center gap-3 mt-8">
            <button
              type="button"
              onClick={handleAddProduct}
              disabled={isLoading}
              className="bg-amber-400 hover:bg-amber-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm px-10 py-2.5 rounded-lg transition-colors tracking-widest"
            >
              {isLoading ? "ADDING..." : "ADD"}
            </button>
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="bg-gray-100 hover:bg-gray-200 disabled:opacity-50 text-gray-600 font-bold text-sm px-6 py-2.5 rounded-lg transition-colors tracking-widest"
            >
              DISCARD
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}