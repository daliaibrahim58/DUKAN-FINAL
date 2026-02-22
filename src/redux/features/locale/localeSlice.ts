// store/slices/localeSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface LocaleState {
  current: string;
}

const initialState: LocaleState = {
  current: "en", // default
};

export const localeSlice = createSlice({
  name: "locale",
  initialState,
  reducers: {
    setLocale: (state, action: PayloadAction<string>) => {
      state.current = action.payload;
    },
  },
});

export const { setLocale } = localeSlice.actions;
export default localeSlice.reducer;
