import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const apiSlice = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: "https://product-management-system-backend-iha7.onrender.com",
    credentials: "include",
  }),
  endpoints: () => ({}),
  tagTypes: ["Category", "SubCategory","Product","Wishlist"],
});
