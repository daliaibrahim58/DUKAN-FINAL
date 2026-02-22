import { baseApi, SuccessResponse } from "@/redux/app/baseApi";

const vendorsApi = baseApi.injectEndpoints({
    endpoints:(builder)=>({
        getAllVendors:builder.query<SuccessResponse<{vendors:any[]}> , void>({
            query:()=>'vendor'
        })
    })
})
export const {useGetAllVendorsQuery} = vendorsApi
