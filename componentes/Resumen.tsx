import type { ReactNode } from 'react';
import { dinero, type Gorra } from '@/lib/gorras';

export default function Resumen({ items, total, children }: { items: Gorra[]; total: number; children?: ReactNode }) {
  return (
    <aside className="recibo" aria-label="Resumen">
      <dl>
        {items.map(g => <div key={g.slug}><dt>{g.nombre}</dt><dd>{dinero(g.precio)}</dd></div>)}
        <div><dt>Envío</dt><dd>Por confirmar</dd></div>
        <div className="total"><dt>Total</dt><dd>{dinero(total)}</dd></div>
      </dl>
      {children}
    </aside>
  );
}
