"use client";

import { NextIntlClientProvider } from "next-intl";
import { ThemeProvider } from "next-themes";
import { Provider } from "react-redux";
import { DirectionProvider } from "./DirectionProvider";
import { store } from "@/redux/app/store";

export function Providers({
  locale,
  messages,
  children,
}: {
  locale: string;
  messages: any;
  children: React.ReactNode;
}) {
  return (
    <NextIntlClientProvider
      locale={locale}
      messages={messages}
      timeZone="Africa/Cairo"
    >
      <Provider store={store}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <DirectionProvider locale={locale}>{children}</DirectionProvider>
        </ThemeProvider>
      </Provider>
    </NextIntlClientProvider>
  );
}
