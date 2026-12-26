'use client';

import Image from 'next/image';
import { useBolsa } from '@/lib/bolsa';
import type { Gorra } from '@/lib/gorras';
import Velo from './Velo';

export default function Escenario({ gorra }: { gorra: Gorra }) {
  const enBolsa = useBolsa().slugs.includes(gorra.slug);
  return (
    <div className="escenario">
      {gorra.vendida ? <div className="apagada"><Velo gorra={gorra} /></div> : (
        <>
          <Image className="letras" src={`/gorras/${gorra.slug}-letras.webp`} alt="" width={1300} height={500} sizes="(max-width:900px) 100vw, 60vw" priority />
          <Image className={gorra.nombre.length > 5 ? "protagonista baja" : "protagonista"} src={`/gorras/${gorra.slug}-grande.webp`} alt={`Gorra ${gorra.nombre}. ${gorra.corona}. Visera ${gorra.visera.toLowerCase()}.`} width={1300} height={1000} sizes="(max-width:900px) 90vw, 55vw" priority />
        </>
      )}
      <p className="oculto" role="status">{enBolsa ? 'Está en tu bolsa' : ''}</p>
    </div>
  );
}
