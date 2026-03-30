import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { apiSlice } from "./apiSlice";

export const productApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // 👉 Get all products (search + filter + pagination)
    getProducts: builder.query({
      query: ({
        search = "",
        category = "",
        subCategory = "",
        page = 1,
        limit = 6,
      } = {}) =>
        `/api/products?search=${search}&category=${category}&subCategory=${subCategory}&page=${page}&limit=${limit}`,
      providesTags: ["Product"],
    }),
    // 👉 Get single product
    getSingleProduct: builder.query({
      query: (id) => `/api/products/${id}`,
      providesTags: ["Product"],
    }),

    // 👉 Create product (with images)
    createProduct: builder.mutation({
      query: (formData) => ({
        url: "/api/products/",
        method: "POST",
        body: formData, // FormData for images
      }),
      invalidatesTags: ["Product"],
    }),

    // 👉 Update product (with images)
    updateProduct: builder.mutation({
      query: ({ id, formData }) => ({
        url: `/api/products/${id}`,
        method: "PUT",
        body: formData,
      }),
      invalidatesTags: ["Product"],
    }),

    // 👉 Delete product
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/api/products/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Product"],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetSingleProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productApi;
