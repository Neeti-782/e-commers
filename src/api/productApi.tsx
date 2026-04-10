import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

interface ProductQueryParams {
  search?: string;
  category?: string;
  limit?: number;
  skip?: number;
}

export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://dummyjson.com/",
  }),

  endpoints: (builder) => ({
    getProducts: builder.query<any, ProductQueryParams>({
      query: ({ search, category, limit = 12, skip = 0 } = {}) => {
        if (search) {
          return `products/search?q=${search}&limit=${limit}&skip=${skip}`;
        }

        if (category) {
          return `products/category/${category}?limit=${limit}&skip=${skip}`;
        }

        return `products?limit=${limit}&skip=${skip}`;
      },
    }),

    getProductById: builder.query<any, number>({
      query: (id) => `products/${id}`,
    }),

    getCategories: builder.query<string[], void>({
      query: () => "products/categories",
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useGetCategoriesQuery,
} = productApi;
