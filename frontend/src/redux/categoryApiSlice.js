import { apiSlice } from "./apiSlice";

const categoryApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Get all categories
    getCategories: builder.query({
      query: () => "/api/categories/",
      providesTags: ["Category"],
    }),

    //  Create category 
    createCategory: builder.mutation({
      query: (data) => ({
        url: "/api/categories/",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Category"],
    }),
  }),
});

export const { useGetCategoriesQuery, useCreateCategoryMutation } = categoryApi;
