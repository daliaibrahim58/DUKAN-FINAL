import { API_URL } from "@/constants";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { toast } from "sonner";
import { RootState } from "./store";
import { useLocale } from "next-intl";

interface ErrorResponse {
  message: string;
  status: boolean;
}

// Define success response type with a dynamic DT
export interface SuccessResponse<DataType = any> {
  data: DataType;
  message: string;
  status: boolean;
}

const baseQuery = fetchBaseQuery({
  baseUrl: API_URL,
  prepareHeaders: (headers, { getState }) => {
    const state = getState() as RootState;
    const token = state.auth.token;
    const locale = state.locale?.current || "en"; // adjust this based on where you're storing language
    if (token) headers.set("authorization", `Bearer ${token}`);
    if (locale) headers.set("accept-language", locale);
    return headers;
  },
});

const baseQueryWithInterceptor: typeof baseQuery = async (
  args,
  api,
  extraOptions
) => {
  const result = await baseQuery(args, api, extraOptions);
  const method = typeof args === "string" ? "GET" : args.method || "GET";
  // console.log(method, result);
  if (!!result.error) {
    console.log(result.error.data);

    toast.error((result.error?.data as ErrorResponse).message);
  }
  return result;
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithInterceptor,
  tagTypes: ["Offers", "Products", "Variants", "Categories", "HomeSections"],
  endpoints: () => ({}),
});
