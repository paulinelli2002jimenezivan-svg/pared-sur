import type { APIRoute } from 'astro';
import { SITIO } from '../sitio';
import { notasPublicadas } from '../notas';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async ({ site }) => {
  const notas = await notasPublicadas();
  const items = notas.map((n) => {
    const link = new URL(`/notas/${n.id}`, site).href;
    return `<item><title>${esc(n.data.titulo)}</title><link>${link}</link><guid>${link}</guid><pubDate>${n.data.fecha.toUTCString()}</pubDate><description>${esc(n.data.bajada)}</description></item>`;
  }).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${SITIO.nombre}</title><link>${site}</link><description>${esc(SITIO.descripcion)}</description><language>es-ar</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
