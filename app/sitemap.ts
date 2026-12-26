import type { MetadataRoute } from 'next';
import { gorras } from '@/lib/gorras';

export default function sitemap(): MetadataRoute.Sitemap {
  const sitio = process.env.NEXT_PUBLIC_SITIO ?? 'http://localhost:3000';
  return ['', '/gorras', ...gorras.map(g => `/gorras/${g.slug}`), '/contacto', '/legal/cambios', '/legal/terminos', '/legal/privacidad'].map(r => ({ url: sitio + r }));
}
