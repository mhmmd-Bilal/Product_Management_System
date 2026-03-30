import { apiSlice } from "./apiSlice";

const subCategoryApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // 👉 Get subcategories by categoryId
    getSubCategories: builder.query({
      query: (categoryId) => `/api/subcategories/${categoryId}`,
      providesTags: ["SubCategory"],
    }),

    // 👉 Create subcategory (Protected)
    createSubCategory: builder.mutation({
      query: (data) => ({
        url: "/api/subcategories/",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["SubCategory"],
    }),
  }),
});

export const {
  useGetSubCategoriesQuery,
  useCreateSubCategoryMutation,
} = subCategoryApi;