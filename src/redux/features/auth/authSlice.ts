import { USER_COOKIE, TOKEN_COOKIE, VENDOR_COOKIE } from "@/constants/index";
import { IUser, IVendor } from "@/types/auth";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { setCookie, getCookie, deleteCookie } from "cookies-next";

export interface IAuthState {
  user:IUser | null
  token: string | null;
  vendor:IVendor | null
}
const initialState: IAuthState = {
  user: getCookie(USER_COOKIE)
    ? JSON.parse(getCookie(USER_COOKIE) as string)
    : null,
  token: (getCookie(TOKEN_COOKIE) as string) || null,
  vendor: getCookie(VENDOR_COOKIE)
    ? JSON.parse(getCookie(VENDOR_COOKIE) as string)
    : null,
};

const cookieConfig = {
  maxAge: 60 * 60 * 24 * 7, // 7 days
  secure: true,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<NonNullable<IAuthState>>) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      setCookie(USER_COOKIE, action.payload.user, cookieConfig);
      setCookie(TOKEN_COOKIE, action.payload.token, cookieConfig);
    },
    setVendor: (state, action: PayloadAction<NonNullable<IAuthState>>) => {      
      state.vendor = action.payload.vendor;
      state.token = action.payload.token;
      setCookie(VENDOR_COOKIE, action.payload.vendor, cookieConfig);
      setCookie(TOKEN_COOKIE, action.payload.token, cookieConfig);
    },
    logoutUser: (state) => {
      console.log("logoutUser");
      state.user = null;
      state.token = null;
      state.vendor = null;
      deleteCookie(USER_COOKIE);
      deleteCookie(VENDOR_COOKIE);
      deleteCookie(TOKEN_COOKIE);
    },
  },
});

export const { setUser, logoutUser , setVendor } = authSlice.actions;
export default authSlice;
