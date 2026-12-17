import {defineRouting} from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['el', 'en'],
  defaultLocale: 'en',
  localePrefix: 'always',
  localeDetection: true,
  // The page metadata and sitemap already set hreflang. next-intl's Link header
  // would point x-default at unprefixed URLs, which redirect.
  alternateLinks: false,
  localeCookie: {
    // Expire in one year
    maxAge: 60 * 60 * 24 * 365
  }
})
