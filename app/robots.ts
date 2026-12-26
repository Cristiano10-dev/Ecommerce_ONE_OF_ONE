import type { MetadataRoute } from 'next';
import { abierta } from '@/lib/negocio';

export default function robots(): MetadataRoute.Robots {
  if (!abierta) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/bolsa', '/pagar'] },
    sitemap: `${process.env.NEXT_PUBLIC_SITIO}/sitemap.xml`,
  };
}
