// ─────────────────────────────────────────────────────────────
//  DATOS GENERALES DE PARED SUR
//  Cambiá acá los links, el correo y los textos fijos.
// ─────────────────────────────────────────────────────────────

export const SITIO = {
  nombre: 'Pared Sur',
  bajada: 'Crónicas, cultura e historias de montañas',
  descripcion: 'Revista digital independiente de montaña.',
  autor: 'Iván Paulinelli Jimenez',
  autorBio: 'Periodista, fotógrafo y montañista argentino. Dirige Pared Sur.',
  autorFoto: '/fotos/ivan-paulinelli-jimenez.jpg',

  // Redes y contacto (reemplazá por los reales)
  instagram: 'https://www.instagram.com/las_cronicasdeltanque/',
  youtube: 'https://www.youtube.com/@Cr%C3%B3nicasDelTanque',
  correo: 'paulinelli2002jimenezivan@gmail.com',

  // Formulario de contacto: pegá acá la dirección que te dé Formspree
  // (ej: https://formspree.io/f/abcdwxyz). Si queda vacío, el botón abre el correo.
  formularioContacto: '',

  // Suscripción por correo: dirección del formulario de tu servicio de newsletter.
  // Si queda vacío, ese bloque no se muestra en el pie.
  formularioNewsletter: '',

  // Foto grande de la portada (guardala en public/fotos/). Vacío = dibujo de montañas.
  fotoPortada: '/fotos/portada-ascenso.jpg',
  creditoPortada: 'Maximiliano Marcone en el Cerro El Bolsón, Tucumán. Foto: Iván Paulinelli Jimenez.',

  // Montañas recortadas (PNG/WebP con fondo transparente) para la portada en versión clara.
  // Si está cargada, tiene prioridad sobre fotoPortada.
  siluetaPortada: '',

  notasPorPagina: 9,
};

export const SECCIONES = [
  { slug: 'cronicas', nombre: 'Crónicas', corta: 'Relatos en primera persona', larga: 'Relatos en primera persona sobre cumbres, caminatas y vida en la montaña.' },
  { slug: 'cultura', nombre: 'Cultura', corta: 'Quienes trabajan en la montaña, sus oficios y tradiciones', larga: 'Gente, oficios y tradiciones de quienes viven y trabajan en la montaña.' },
  { slug: 'historia', nombre: 'Historia', corta: 'Cumbres del mundo, pioneros y primeras ascensiones', larga: 'Cumbres, pioneros y primeras ascensiones que marcaron el montañismo.' },
  { slug: 'expediciones', nombre: 'Expediciones', corta: 'Planificación, bitácoras y resultados, propias y de compañeros', larga: 'Planificación, bitácoras y resultados de expediciones de montaña.' },
] as const;

// Secciones que existen pero no aparecen en el menú de arriba.
export const SECCIONES_OCULTAS = [
  { slug: 'editorial', nombre: 'Editorial', corta: 'Textos de la revista', larga: 'Presentaciones, anuncios y textos de la revista sobre su propio camino.' },
] as const;

export const TODAS_LAS_SECCIONES = [...SECCIONES, ...SECCIONES_OCULTAS];

export const seccion = (slug: string) => TODAS_LAS_SECCIONES.find((s) => s.slug === slug)!;

export const fecha = (d: Date) =>
  d.toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
