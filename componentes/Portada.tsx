'use client';

import Link from 'next/link';
import { useSyncExternalStore } from 'react';
import DitherVeil from './DitherVeil';

const consulta = '(max-width:560px)';
const suscribir = (f: () => void) => {
  const m = matchMedia(consulta);
  m.addEventListener('change', f);
  return () => m.removeEventListener('change', f);
};

export default function Portada() {
  const movil = useSyncExternalStore(suscribir, () => matchMedia(consulta).matches, () => null);
  return (
    <section className="portada">
      <div className="velo">
        {movil !== null && (
          <DitherVeil
            src={movil ? '/arte/portada-movil.jpg' : '/arte/portada.jpg'} fit="cover" pixelSize={movil ? 2 : 3}
            inkColor="#0b0b0d" paperColor="#f3f1ea" contrast={1.2} brightness={movil ? -0.11 : 0.01}
            revealRadius={movil ? 120 : 210} linger={1.4} wander
          />
        )}
      </div>
      <div className="lema">
        <h1>Tu gorra no la tiene nadie más</h1>
        <p>Hacemos una de cada una. Cuando se va, se va.</p>
        <Link className="boton" href="/gorras">Ver las gorras</Link>
      </div>
    </section>
  );
}
