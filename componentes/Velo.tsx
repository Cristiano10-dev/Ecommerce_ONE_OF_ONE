'use client';

import type { Gorra } from '@/lib/gorras';
import DitherVeil from './DitherVeil';

/** Foto de una gorra que ya tiene dueño: en puntos y tachada con aerosol. */
export default function Velo({ gorra }: { gorra: Gorra }) {
  return (
    <>
      <DitherVeil
        src={`/gorras/${gorra.slug}-cartel.jpg`} fit="cover" pixelSize={2} inkColor="#111214" paperColor="#d9d6cc"
        contrast={1.25} brightness={0.14} revealRadius={95} linger={0.8} clickBurst={false}
      />
      <svg className="tachon" viewBox="0 0 300 300" fill="none" strokeWidth="15" strokeLinecap="round" aria-hidden="true">
        <path d="M14 22Q150 126 284 272" />
        <path d="M280 16Q142 150 22 282" />
      </svg>
    </>
  );
}
