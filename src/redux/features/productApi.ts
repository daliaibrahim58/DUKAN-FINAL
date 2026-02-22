import { baseApi, SuccessResponse } from "@/redux/app/baseApi";
import { ProductsResponse, GetProductsParams } from "@/types/product";

export const productsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllProducts: builder.query<
      SuccessResponse<{
        products: any[];
        totalPages: number;
        page: number;
        limit: number;
        total: number;
      }>,
      GetProductsParams | void
    >({
      query: (params = {}) => ({
        url: "/product/with-variants",
        method: "GET",
        params: {
          page: 1,
          limit: 10,
          locale: "en",
          ...params,
        },
      }),
    }),

    getProductDetails: builder.query<
      SuccessResponse<{ product: any }>,
      string
    >({
      query: (slug: string) =>
        `/product/slug/${slug}/with-variants`,
    }),
  }),
});

export const {
  useGetAllProductsQuery,
  useGetProductDetailsQuery,
} = productsApi;
