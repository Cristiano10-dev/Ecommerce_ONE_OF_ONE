'use client';

import Image from 'next/image';
import Link from 'next/link';
import BolsaVacia from '@/componentes/BolsaVacia';
import Resumen from '@/componentes/Resumen';
import { sacar, useBolsa } from '@/lib/bolsa';
import { dinero } from '@/lib/gorras';

export default function Bolsa() {
  const { items, total } = useBolsa();
  if (!items.length) return <BolsaVacia />;
  return (
    <div className="bolsa">
      <ul>
        {items.map(g => (
          <li key={g.slug}>
            <Link className="foto" href={`/gorras/${g.slug}`} style={{ backgroundColor: g.fondo }}><Image src={`/gorras/${g.slug}.webp`} alt={`Ver la gorra ${g.nombre}`} width={1200} height={1200} sizes="290px" /></Link>
            <div><h2>{g.nombre}</h2><button className="enlace" onClick={() => sacar(g.slug)} aria-label={`Quitar ${g.nombre}`}>Quitar</button></div>
            <span className="precio">{dinero(g.precio)}</span>
          </li>
        ))}
      </ul>
      <Resumen items={items} total={total}><Link className="boton ancho" href="/pagar">Pagar</Link></Resumen>
    </div>
  );
}
