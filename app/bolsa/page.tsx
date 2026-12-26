import type { Metadata } from 'next';
import Bolsa from './Bolsa';

export const metadata: Metadata = { title: 'Tu bolsa' };

export default function Pagina() {
  return <section className="calle alta"><div className="ancho-max"><div className="cabeza"><h1>Tu bolsa</h1></div><Bolsa /></div></section>;
}
