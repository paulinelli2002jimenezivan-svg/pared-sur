import type { APIRoute } from 'astro';
import { notasPublicadas } from '../notas';
import { TODAS_LAS_SECCIONES } from '../sitio';

// Mapa del sitio para Google. Se actualiza solo con cada nota nueva.
export const GET: APIRoute = async ({ site }) => {
  const notas = await notasPublicadas();
  const ultima = notas[0]?.data.fecha ?? new Date();
  const url = (p: string) => new URL(p, site).href;
  const fijas = ['/', '/sobre', '/contacto', '/youtube', ...TODAS_LAS_SECCIONES.map((s) => `/${s.slug}`)];
  const filas = [
    ...fijas.map((p) => ({ loc: url(p), mod: ultima })),
    ...notas.map((n) => ({ loc: url(`/notas/${n.id}`), mod: n.data.fecha })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${filas.map((f) => `  <url><loc>${f.loc}</loc><lastmod>${f.mod.toISOString().slice(0, 10)}</lastmod></url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
