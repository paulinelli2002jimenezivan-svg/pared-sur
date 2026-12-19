import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const notas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notas' }),
  schema: z.object({
    titulo: z.string(),
    bajada: z.string(),
    seccion: z.enum(['actualidad', 'cronicas', 'cultura', 'historia', 'rutas', 'editorial']),
    fecha: z.coerce.date(),
    autor: z.string().default('Iván Paulinelli Jimenez'),
    portada: z.string().optional(),
    miniatura: z.string().optional(), // foto solo para la tarjeta de afuera (si no hay portada)
    epigrafe: z.string().optional(),
    destacada: z.boolean().default(false),
    borrador: z.boolean().default(false),
  }),
});

const videos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/videos' }),
  schema: z.object({
    titulo: z.string(),
    link: z.string().url(),
    duracion: z.string(),
    fecha: z.coerce.date(),
    descripcion: z.string().optional(),
    miniatura: z.string().optional(),
  }),
});

export const collections = { notas, videos };
