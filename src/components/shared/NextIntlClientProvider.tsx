// src/components/shared/NextIntlClientProvider.tsx
'use client'

import { NextIntlClientProvider } from 'next-intl'
import { ReactNode } from 'react'

export function NextIntlProvider({
  locale,
  messages,
  children
}: {
  locale: string
  messages: any
  children: ReactNode
}) {
  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      {children}
    </NextIntlClientProvider>
  )
}