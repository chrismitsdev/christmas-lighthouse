import type {MetadataRoute} from 'next'
import {routing} from '@/src/i18n/routing'
import {siteUrl} from '@/src/lib/seo'

// Only the home page: the menu pages are noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    alternates: {
      languages: {
        ...Object.fromEntries(
          routing.locales.map((other) => [other, `${siteUrl}/${other}`])
        ),
        'x-default': `${siteUrl}/${routing.defaultLocale}`
      }
    },
    videos: [
      {
        title: '2026 Christmas Parade',
        description:
          'Highlights from the 2026 Christmas parade and tree lighting in Alexandroupoli.',
        thumbnail_loc: `${siteUrl}/sections/parade/images/parade-2026-video-poster.webp`,
        content_loc: `${siteUrl}/sections/parade/video/parade-2026-video.mp4`,
        publication_date: '2026-12-09',
        family_friendly: 'yes'
      }
    ]
  }))
}
