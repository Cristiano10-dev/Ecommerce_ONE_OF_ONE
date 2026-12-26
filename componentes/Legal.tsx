import type { ReactNode } from 'react';
import { faltantes, negocio, nombres, type Dato as Clave } from '@/lib/negocio';

/** Un dato del vendedor, o un aviso visible si todavía falta. */
export function Dato({ de }: { de: Clave }) {
  return negocio[de] ? <>{negocio[de]}</> : <mark>falta {nombres[de]}</mark>;
}

export function Vendedor() {
  return (
    <dl>
      <div><dt>Vendedor</dt><dd><Dato de="titular" /></dd></div>
      <div><dt>NIT</dt><dd><Dato de="nit" /></dd></div>
      <div><dt>Dirección de notificación</dt><dd><Dato de="direccion" />, <Dato de="ciudad" />, Colombia</dd></div>
      <div><dt>Teléfono</dt><dd><Dato de="telefono" /></dd></div>
      <div><dt>Correo</dt><dd>{negocio.correo ? <a href={`mailto:${negocio.correo}`}>{negocio.correo}</a> : <Dato de="correo" />}</dd></div>
    </dl>
  );
}

export default function Legal({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="legal">
      <div className="hoja">
        <h1>{titulo}</h1>
        {faltantes().length > 0 && <p className="borrador">Borrador. Esta página se completa antes de abrir la tienda.</p>}
        {children}
        {titulo !== 'Contacto y reclamos' && <p>Rige desde: <Dato de="vigencia" />.</p>}
      </div>
    </section>
  );
}
