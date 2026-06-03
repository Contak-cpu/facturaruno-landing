import type { MetadataRoute } from 'next'
import { SITE } from '@/components/site/site-config'
import { ARTICLES } from '@/lib/content'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${SITE.domain}`
  const routes = ['', '/funciones', '/integraciones', '/precios', '/educacion']

  const staticPages = routes.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.8,
  }))

  const articlePages = ARTICLES.map((a) => ({
    url: `${base}/educacion/${a.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticPages, ...articlePages]
}
