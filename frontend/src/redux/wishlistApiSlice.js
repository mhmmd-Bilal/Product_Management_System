import { apiSlice } from "./apiSlice";

const wishlistApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    toggleWishlist: builder.mutation({
      query: (productId) => ({
        url: "/api/wishlist/toggle",
        method: "POST",
        body: { productId },
      }),
      invalidatesTags: ["Wishlist"],
    }),

    getWishlist: builder.query({
      query: () => "/api/wishlist",
      providesTags: ["Wishlist"],
    }),
  }),
});

export const { useToggleWishlistMutation, useGetWishlistQuery } =
  wishlistApiSlice;
