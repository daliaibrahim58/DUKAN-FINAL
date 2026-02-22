import { ILang } from "@/types/lang";

export const TOKEN_COOKIE = "DokanAbdelaziz.token";
export const USER_COOKIE = "DokanAbdelaziz.user";
export const VENDOR_COOKIE = "DokanAbdelaziz.vendor";
export const FORGOT_PASSWORD_EMAIL = "DokanAbdelaziz.forgotpassword.email";
export const IS_FIRST_VISIT = "DokanAbdelaziz.first-visit";
export const LAST_VISIT = "DokanAbdelaziz.last-visit";
export const NEXT_LOCALE = "DokanAbdelaziz.NEXT_LOCALE";

export const Languages: ILang[] = [
  { code: "en", name: "English", flag: "/icons/enFlag.svg" },
  { code: "ar", name: "Arabic", flag: "/icons/arFlag.svg" },
];

export const API_URL = process.env.NEXT_PUBLIC_URL;
