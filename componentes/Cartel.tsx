'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useBolsa } from '@/lib/bolsa';
import { dinero, type Gorra } from '@/lib/gorras';
import Etiqueta from './Etiqueta';
import Velo from './Velo';

export default function Cartel({ gorra, grande }: { gorra: Gorra; grande?: boolean }) {
  const enBolsa = useBolsa().slugs.includes(gorra.slug);
  const apagada = gorra.vendida || enBolsa;
  return (
    <li className={grande ? 'cartel grande' : 'cartel'}>
      <Link href={`/gorras/${gorra.slug}`}>
        <span className="foto" style={{ backgroundColor: gorra.fondo }}>
          {apagada ? <Velo gorra={gorra} /> : (
            <Image src={`/gorras/${gorra.slug}.webp`} alt="" width={1200} height={1200} sizes={grande ? '(max-width:900px) 100vw, 640px' : '(max-width:900px) 50vw, 320px'} />
          )}
        </span>
        <span className="pie">
          <Etiqueta nombre={gorra.nombre} />
          <span className="precio">{gorra.vendida ? 'Vendida' : enBolsa ? 'En tu bolsa' : dinero(gorra.precio)}</span>
        </span>
      </Link>
    </li>
  );
}
