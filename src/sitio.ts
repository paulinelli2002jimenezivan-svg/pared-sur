// ─────────────────────────────────────────────────────────────
//  DATOS GENERALES DE PARED SUR
//  Cambiá acá los links, el correo y los textos fijos.
// ─────────────────────────────────────────────────────────────

export const SITIO = {
  nombre: 'Pared Sur',
  bajada: 'Crónicas, cultura e historias de montañas',
  descripcion: 'Medio digital independiente de montaña.',
  autor: 'Iván Paulinelli Jimenez',
  autorBio: 'Periodista y montañista argentino. Dirige Pared Sur.',
  autorFoto: '/fotos/ivan-paulinelli-jimenez-2.jpg',

  // Redes y contacto (reemplazá por los reales)
  instagram: 'https://www.instagram.com/las_cronicasdeltanque/',
  youtube: 'https://www.youtube.com/@Cr%C3%B3nicasDelTanque',
  correo: 'paredsurmedio@gmail.com',
  // WhatsApp: número con código de país, sin + ni espacios (ej: 5493815551234). Vacío = no se muestra.
  whatsapp: '5493813391010',

  // Formulario de contacto: pegá acá la dirección que te dé Formspree
  // (ej: https://formspree.io/f/abcdwxyz). Si queda vacío, el botón abre el correo.
  formularioContacto: '',

  // Suscripción por correo: dirección del formulario de tu servicio de newsletter.
  // Si queda vacío, ese bloque no se muestra en el pie.
  formularioNewsletter: '',
  // Muestra el formulario de suscripción (MailerLite) en la portada y al final de las notas.
  newsletterActivo: false,

  // Foto grande de la portada (guardala en public/fotos/). Vacío = dibujo de montañas.
  fotoPortada: '/fotos/portada-ascenso.jpg',
  creditoPortada: 'Maximiliano Marcone en el Cerro El Bolsón, Tucumán. Foto: Iván Paulinelli Jimenez.',

  // Montañas recortadas (PNG/WebP con fondo transparente) para la portada en versión clara.
  // Si está cargada, tiene prioridad sobre fotoPortada.
  siluetaPortada: '',

  notasPorPagina: 9,
};

export const SECCIONES = [
  { slug: 'actualidad', nombre: 'Actualidad', corta: 'Lo que pasa en el montañismo cada semana', larga: 'Noticias, expediciones, récords y novedades del montañismo en Argentina y en el mundo.' },
  { slug: 'cronicas', nombre: 'Crónicas', corta: 'Relatos en primera persona', larga: 'Relatos en primera persona sobre cumbres, caminatas y vida en la montaña.' },
  { slug: 'cultura', nombre: 'Cultura', corta: 'Quienes trabajan en la montaña, sus oficios y tradiciones', larga: 'Gente, oficios y tradiciones de quienes viven y trabajan en la montaña.' },
  { slug: 'historia', nombre: 'Historia', corta: 'Cumbres del mundo, pioneros y primeras ascensiones', larga: 'Cumbres, pioneros y primeras ascensiones que marcaron el montañismo.' },
  { slug: 'rutas', nombre: 'Rutas', corta: 'Cómo llegar y cómo subir cada montaña', larga: 'Accesos, permisos, épocas y rutas de ascenso de las montañas de Argentina y de toda la cordillera.',
    invitacion: [
      'En esta sección vamos a publicar artículos sobre las distintas rutas de ascenso de las montañas de Argentina y de toda la cordillera. Cada nota va a reunir lo necesario para planificar una salida, desde cómo llegar y qué permisos tramitar hasta la mejor época, los campamentos y lo que conviene saber de cada tramo.',
      'Si conocés una ruta que valga la pena compartir o querés escribir sobre una, nos encantaría leerte. Escribinos y la sumamos a Pared Sur.',
    ],
    botonInvitacion: 'Proponer una ruta' },
] as const;

// Secciones que existen pero no aparecen en el menú de arriba.
export const SECCIONES_OCULTAS = [
  { slug: 'editorial', nombre: 'Editorial', corta: 'Textos del medio', larga: 'Presentaciones, anuncios y textos del medio sobre su propio camino.' },
] as const;

export const TODAS_LAS_SECCIONES = [...SECCIONES, ...SECCIONES_OCULTAS];

export const seccion = (slug: string) => TODAS_LAS_SECCIONES.find((s) => s.slug === slug)!;

export const fecha = (d: Date) =>
  d.toLocaleDateString('es-AR', {
    day: 'numeric', month: 'long', year: 'numeric',
    // fecha sola (sin hora) se guarda a las 00:00 UTC; con hora, se muestra en hora argentina
    timeZone: d.getUTCHours() || d.getUTCMinutes() ? 'America/Argentina/Buenos_Aires' : 'UTC',
  });
