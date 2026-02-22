/* eslint-disable @typescript-eslint/no-unused-vars */
import { baseApi, SuccessResponse } from "@/redux/app/baseApi";
import { IAuthState, setUser, setVendor } from "./authSlice";
import { IUser, IVendor } from "@/types/auth";

const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    loginUser: builder.mutation<
      SuccessResponse<IAuthState>,
      { email: string; password: string }  > 
    ({
      query: (data) => ({
        url: "/user/login",
        method: "POST",
        body: data,
      }),
      async onQueryStarted(_args, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          console.log('User Logged In ' , data.data);
          
          dispatch(setUser({
            user:data.data.user,
            token:data.data.token,
            vendor:null
          }))
        } catch (error) {
          console.log(error);
        }
      },
    }),
    loginVendor: builder.mutation<
      SuccessResponse<{vendor:IVendor , token:string}>,
      { email: string; password: string }
    >({
      query: (data) => ({
        url: "/vendor/login",
        method: "POST",
        body: data,
      }),
      async onQueryStarted(_args, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          console.log("Full vendor login response:", data.data.vendor); // Debug log
          dispatch(
            setVendor({
              vendor: data.data.vendor,
              token: data.data.token, // Make sure this matches your API response
              user: null,
            })
          );
        } catch (error) {
          console.error("Vendor login failed:", error);
        }
      },
      
    }),

    createVendor: builder.mutation<SuccessResponse<{ vendor: IVendor }>, any>({
      query: (data) => ({
        url: "/vendor",
        method: "POST",
        body: data,
      }),
    }),
    createUser:builder.mutation<SuccessResponse<{user:IUser}> , any>({
      query:(data) =>({
        url:'/user',
        method:'POST',
        body:data
      })
    })
  }),
});

export const {
  useLoginUserMutation,
  useLoginVendorMutation,
  useCreateVendorMutation,
  useCreateUserMutation
} = authApi;
