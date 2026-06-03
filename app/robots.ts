import type { MetadataRoute } from 'next'
import { SITE } from '@/components/site/site-config'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `https://${SITE.domain}/sitemap.xml`,
  }
}
