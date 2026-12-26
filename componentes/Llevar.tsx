'use client';

import Link from 'next/link';
import { meter, sacar, useBolsa } from '@/lib/bolsa';
import type { Gorra } from '@/lib/gorras';

export default function Llevar({ gorra }: { gorra: Gorra }) {
  const enBolsa = useBolsa().slugs.includes(gorra.slug);
  if (gorra.vendida) return <Link className="boton ancho" href="/gorras">Ver las que quedan</Link>;
  if (!enBolsa) return <button className="boton ancho" onClick={() => meter(gorra.slug)}>Llevármela</button>;
  return (
    <div className="llevada">
      <Link className="boton ancho" href="/bolsa">Ver mi bolsa</Link>
      <button className="enlace" onClick={() => sacar(gorra.slug)}>Quitarla de la bolsa</button>
    </div>
  );
}
