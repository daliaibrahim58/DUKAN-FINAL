import { baseApi, SuccessResponse } from "@/redux/app/baseApi";

const brandsApi = baseApi.injectEndpoints({
    endpoints:(builder)=>({
        getAllBrands:builder.query<SuccessResponse<{brands:any[]}> , void>({
            query:()=>'brands'
        })
    })
})
export const {useGetAllBrandsQuery} = brandsApi