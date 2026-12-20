# Pared Sur · sitio web

Medio digital independiente de montaña. Sitio hecho con Astro y publicado en Vercel.

## Qué hay en cada carpeta

| Carpeta / archivo | Para qué sirve |
|---|---|
| `src/sitio.ts` | Links de Instagram y YouTube, correo, foto de portada, formularios. **Lo primero que hay que completar.** |
| `src/content/notas/` | Las notas. Cada nota es un archivo `.md`. |
| `src/content/videos/` | Los videos de YouTube. Cada video es un archivo `.md`. |
| `public/fotos/` | Las fotos de las notas y de la portada. |
| `plantillas/` | Plantillas para copiar al crear una nota o un video nuevo. |
| `src/pages/sobre.astro` | Textos de la página "Sobre Pared Sur". |
| `src/pages/` y `src/styles/` | El diseño. No hace falta tocarlos para publicar. |

## Publicar por primera vez

1. **GitHub.** Creá una cuenta en github.com y un repositorio nuevo llamado `pared-sur`.
   Subí todos los archivos de esta carpeta (botón *Add file → Upload files*, arrastrás todo).
2. **Vercel.** Entrá a vercel.com con tu cuenta de GitHub → *Add New → Project* → elegí `pared-sur` → *Deploy*.
   Vercel detecta Astro solo. En un minuto te da una dirección tipo `pared-sur.vercel.app`.
3. **Dominio de NIC.ar.** En Vercel: *Settings → Domains → Add* y escribí tu dominio (ej. `paredsur.com.ar`).
   Vercel te muestra los servidores DNS (`ns1.vercel-dns.com` y `ns2.vercel-dns.com`).
   En NIC.ar: *Mis dominios → Delegaciones* → cargá esos dos servidores. Puede tardar unas horas en andar.
4. En `astro.config.mjs` poné tu dominio real en `site:`.

## Subir una nota nueva

1. Copiá `plantillas/nota.md` dentro de `src/content/notas/` y renombralo (ej. `aconcagua-un-ano-despues.md`).
2. Completá título, bajada, sección, fecha y escribí el texto.
3. Si tiene fotos, subilas a `public/fotos/` y poné su nombre en `portada:`.
4. Subí los archivos a GitHub. Vercel publica solo en uno o dos minutos.

Con `destacada: true` la nota aparece grande en la portada. Con `borrador: true` no se publica.

## Subir un video

Copiá `plantillas/video.md` en `src/content/videos/`, pegá el link de YouTube, la duración y la fecha. La miniatura sale sola.

## Formularios (opcional)

- **Contacto:** creá un formulario gratis en formspree.io y pegá su dirección en `formularioContacto` (en `src/sitio.ts`). Mientras esté vacío, el botón abre el correo de quien escribe.
- **Newsletter:** cuando elijas un servicio (Buttondown, MailerLite, etc.), pegá la dirección de su formulario en `formularioNewsletter` y aparece el bloque de suscripción en el pie de la portada.

## Probar en tu compu (opcional)

Con Node.js instalado: `npm install` y después `npm run dev`. Abrí http://localhost:4321

## Notas programadas

Una nota con fecha y hora futura queda programada. No aparece en la web hasta que llega ese momento.
Escribí la fecha con la hora argentina, por ejemplo `fecha: 2026-12-22T09:00:00-03:00`.
Cada hora, una tarea automática de GitHub (`.github/workflows/notas-programadas.yml`) revisa si alguna nota llegó a su hora y, si es así, hace que Vercel vuelva a armar la web. La nota puede tardar hasta una hora en aparecer.
