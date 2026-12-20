import { getCollection, type CollectionEntry } from 'astro:content';

// Todas las notas publicadas (sin borradores ni programadas a futuro), de la más nueva a la más vieja.
// Una nota con fecha futura queda programada: aparece sola cuando llega su fecha y hora.
export async function notasPublicadas(): Promise<CollectionEntry<'notas'>[]> {
  const ahora = new Date();
  const todas = await getCollection('notas', ({ data }) => !data.borrador && data.fecha <= ahora);
  return todas.sort((a, b) => b.data.fecha.valueOf() - a.data.fecha.valueOf());
}

export async function videosOrdenados(): Promise<CollectionEntry<'videos'>[]> {
  const todos = await getCollection('videos');
  return todos.sort((a, b) => b.data.fecha.valueOf() - a.data.fecha.valueOf());
}

export function minutosDeLectura(texto: string = ''): number {
  const palabras = texto.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(palabras / 220));
}

// Saca el código del video de un link de YouTube para mostrar la miniatura.
export function idYoutube(link: string): string | undefined {
  const m = link.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  return m?.[1];
}

export function miniatura(video: CollectionEntry<'videos'>): string | undefined {
  if (video.data.miniatura) return video.data.miniatura;
  const id = idYoutube(video.data.link);
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : undefined;
}
