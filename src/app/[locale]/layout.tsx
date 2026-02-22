import { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getMessages } from "next-intl/server";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { Providers } from "@/components/shared/Providers";
import { OpenProvider } from "@/context/open-cart-context";
import LocaleInitializer from "@/components/shared/localinitializer";
import { routing } from "@/i18n/routing";

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <Providers locale={locale} messages={messages}>
      <LocaleInitializer />

      <OpenProvider>
        <Header />
        {children}
        <Footer />
      </OpenProvider>
    </Providers>
  );
}
