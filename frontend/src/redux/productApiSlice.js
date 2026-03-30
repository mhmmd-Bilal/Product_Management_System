import { apiSlice } from "./apiSlice";

const productApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    //  Get all products 
    getProducts: builder.query({
      query: ({
        search = "",
        category = "",
        subCategory = "",
        page = 1,
        limit = 3,
      } = {}) =>
        `/api/products?search=${search}&category=${category}&subCategory=${subCategory}&page=${page}&limit=${limit}`,
      providesTags: ["Product"],
    }),

    //  Get single product
    getSingleProduct: builder.query({
      query: (id) => `/api/products/${id}`,
      providesTags: ["Product"],
    }),

    // Create product
    createProduct: builder.mutation({
      query: (formData) => ({
        url: "/api/products/",
        method: "POST",
        body: formData, 
      }),
      invalidatesTags: ["Product"],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetSingleProductQuery,
  useCreateProductMutation,
} = productApi;
