import type { Metadata } from 'next';
import Pagar from './Pagar';

export const metadata: Metadata = { title: 'Pagar', robots: { index: false } };

export default function Pagina() {
  return <section className="calle alta"><div className="ancho-max"><div className="cabeza"><h1>¿A dónde la mandamos?</h1></div><Pagar /></div></section>;
}
