// Revisa si alguna nota programada ya llegó a su fecha y hora.
// Si encuentra alguna que todavía no se publicó, la anota en scripts/programadas-publicadas.txt.
// Ese cambio, al subirse a GitHub, hace que Vercel vuelva a armar la web y la nota aparezca.
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';

const carpeta = 'src/content/notas';
const registro = 'scripts/programadas-publicadas.txt';
const ya = new Set(existsSync(registro) ? readFileSync(registro, 'utf8').split('\n').filter(Boolean) : []);
const ahora = new Date();
const haceUnaSemana = new Date(ahora.getTime() - 7 * 24 * 3600 * 1000);
const nuevas = [];

for (const archivo of readdirSync(carpeta).filter((f) => f.endsWith('.md'))) {
  const texto = readFileSync(`${carpeta}/${archivo}`, 'utf8');
  const cabecera = texto.split('---')[1] ?? '';
  const fecha = cabecera.match(/^fecha:\s*["']?([^"'\n]+)["']?\s*$/m)?.[1];
  const borrador = /^borrador:\s*true\s*$/m.test(cabecera);
  if (!fecha || borrador) continue;
  const cuando = new Date(fecha.trim());
  const id = archivo.replace(/\.md$/, '');
  if (cuando <= ahora && cuando > haceUnaSemana && !ya.has(id)) nuevas.push(id);
}

if (nuevas.length) {
  writeFileSync(registro, [...ya, ...nuevas].join('\n') + '\n');
  console.log('Notas para publicar:', nuevas.join(', '));
} else {
  console.log('No hay notas programadas para publicar ahora.');
}
