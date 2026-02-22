import { baseApi } from "../app/baseApi";

const variantsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getVariantsWithValues: builder.query<any, void>({
            query: () => ({
                url: "variants/types-with-values",
                method: "GET"
            }),
            providesTags: ["Variants"]
        }),
    })
});
export const { useGetVariantsWithValuesQuery } = variantsApi;