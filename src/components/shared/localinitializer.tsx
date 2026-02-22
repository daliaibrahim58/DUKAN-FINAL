// app/[locale]/layout.tsx or a client component inside it
"use client";

import { useEffect } from "react";
import { useLocale } from "next-intl";
import { useDispatch } from "react-redux";
import { setLocale } from "@/redux/features/locale/localeSlice";

export default function LocaleInitializer() {
  const locale = useLocale();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setLocale(locale));
  }, [locale]);

  return null; // no UI
}
