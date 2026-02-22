'use client'

import { ReactNode, useEffect } from 'react'

interface DirectionProviderProps {
  locale: string
  children: ReactNode
}

export function DirectionProvider({
  locale,
  children
}: DirectionProviderProps) {
  const isRTL = locale === 'ar'

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr'
    document.documentElement.lang = locale
  }, [locale, isRTL])

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'}>
      {children}
    </div>
  )
}