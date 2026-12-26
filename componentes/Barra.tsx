'use client';

import Link from 'next/link';
import { useBolsa } from '@/lib/bolsa';

export default function Barra() {
  const { slugs } = useBolsa();
  return (
    <header className="barra">
      <Link className="firma" href="/">One of One</Link>
      <nav aria-label="Principal">
        <Link href="/gorras">Gorras</Link>
        <Link className="solo-ancho" href="/#como-funciona">Cómo funciona</Link>
        <Link href="/bolsa">Bolsa ({slugs.length})</Link>
      </nav>
    </header>
  );
}
