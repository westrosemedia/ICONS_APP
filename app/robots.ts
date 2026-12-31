import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/guarantee/terms'],
      disallow: ['/api/', '/dashboard/', '/checkout/', '/book/', '/guarantee'],
    },
    sitemap: 'https://westrosemedia.com/sitemap.xml',
  }
}
