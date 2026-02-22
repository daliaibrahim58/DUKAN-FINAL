import { IOrder, IPaymentInfo } from "./../../../types/order";
import { baseApi, SuccessResponse } from "@/redux/app/baseApi";

const orderApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createOrder: builder.mutation<
      SuccessResponse<{ order: IOrder; payment?: IPaymentInfo }>,
      Partial<IOrder>
    >({
      query: (data) => ({
        url: "order",
        method: "POST",
        body: data,
      }),
    }),
    getUserOrder: builder.query<SuccessResponse<{ orders: IOrder[] }>, string>({
      query: (userId) => ({
        url: `order/user/${userId}`,
        method: "GET",
      }),
    }),
  }),
});
export const { useCreateOrderMutation, useGetUserOrderQuery } = orderApi;
