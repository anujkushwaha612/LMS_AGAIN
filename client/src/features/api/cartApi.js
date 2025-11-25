import { createApi } from "@reduxjs/toolkit/query/react";
import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const BASE_URL = "http://localhost:5000/user/cart";

export const cartApi = createApi({
  reducerPath: "cartApi",
  tagTypes: ["cartItems"],
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    credentials: "include",
  }),
  endpoints: (builder) => ({
    addToCart: builder.mutation({
      query: (courseId) => ({
        url: "",
        method: "POST",
        body: { courseId },
      }),
      invalidatesTags: ["cartItems"],
    }),
    removeFomCart: builder.mutation({
      query: (courseId) => ({
        url: "",
        method: "DELETE",
        body: { courseId },
      }),
      invalidatesTags: ["cartItems"],
    }),
    getCartItems: builder.query({
      query: () => ({
        url: "",
        method: "GET",
      }),
      providesTags: ["cartItems"],
    }),
  }),
});

export const {
  useAddToCartMutation,
  useRemoveFomCartMutation,
  useGetCartItemsQuery,
} = cartApi;
