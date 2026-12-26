import type { Metadata } from 'next';
import Catalogo from '@/componentes/Catalogo';

export const metadata: Metadata = { title: 'Todas las gorras' };

export default function Pagina() {
  return (
    <section className="calle"><div className="ancho-max">
      <div className="cabeza"><h1>Todas las gorras</h1></div>
      <Catalogo />
    </div></section>
  );
}
