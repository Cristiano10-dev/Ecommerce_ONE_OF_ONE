// Revisa lo que falta para abrir la tienda al público: npm run lanzamiento
import { readFileSync } from 'node:fs';
import { abierta, datosDeMuestra, faltantes, nombres } from '../lib/negocio.ts';

const pendientes = [
  ...faltantes().map(d => `Falta ${nombres[d]} en lib/negocio.ts`),
  datosDeMuestra && 'Las gorras, precios y fotos siguen siendo de muestra (lib/gorras.ts)',
  readFileSync(new URL('../lib/pedido.ts', import.meta.url), 'utf8').includes("motivo: 'sin-conectar' };") && 'El cobro no está conectado (lib/pedido.ts)',
  !process.env.NEXT_PUBLIC_SITIO?.startsWith('https://') && 'Falta NEXT_PUBLIC_SITIO con la dirección https del sitio',
].filter(Boolean);

if (pendientes.length) {
  console.log(`Pendientes antes de abrir (${pendientes.length}):\n` + pendientes.map(p => `  - ${p}`).join('\n'));
  console.log('\nRevisa también los trámites en docs/antes-de-abrir.md.');
  process.exit(1);
}
console.log(abierta ? 'La tienda está abierta y no hay pendientes técnicos.' : 'Sin pendientes técnicos. Revisa docs/antes-de-abrir.md y cambia `abierta` a true.');
