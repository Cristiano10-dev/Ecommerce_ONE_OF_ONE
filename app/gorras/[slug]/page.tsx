import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Cartel from '@/componentes/Cartel';
import Escenario from '@/componentes/Escenario';
import Etiqueta from '@/componentes/Etiqueta';
import Llevar from '@/componentes/Llevar';
import { buscarGorra, dinero, gorras } from '@/lib/gorras';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => gorras.map(g => ({ slug: g.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = buscarGorra((await params).slug);
  return g ? { title: g.nombre, description: g.frase, openGraph: { images: [`/gorras/${g.slug}-cartel.jpg`] } } : {};
}

const vistas = [['frente', 'De frente'], ['lado', 'De lado'], ['atras', 'Por detrás'], ['arriba', 'Desde arriba']];

export default async function Pagina({ params }: Props) {
  const gorra = buscarGorra((await params).slug);
  if (!gorra) notFound();
  const otras = gorras.filter(g => g.slug !== gorra.slug && !g.vendida).slice(0, 4);
  return (
    <>
      <section className="ficha">
        <Escenario gorra={gorra} />
        <div className="compra">
          <Etiqueta nombre={gorra.nombre} como="h1" />
          <p className="importe">{gorra.vendida ? 'Vendida' : dinero(gorra.precio)}</p>
          <p>{gorra.frase} {gorra.vendida ? 'Ya tiene dueño.' : 'Hay una sola.'}</p>
          <Llevar gorra={gorra} />
          {!gorra.vendida && <p className="nota">Precio final en pesos colombianos. El envío se suma antes de pagar. <Link href="/legal/cambios">Cambios y devoluciones</Link></p>}
          <dl>
            <div><dt>Visera</dt><dd>{gorra.visera}</dd></div>
            <div><dt>Corona</dt><dd>{gorra.corona}</dd></div>
            <div><dt>Bordado</dt><dd>{gorra.bordado}</dd></div>
            <div><dt>Talla</dt><dd>Ajustable</dd></div>
          </dl>
        </div>
      </section>
      <section className="vistas" aria-label="Vistas de la gorra">
        {vistas.map(([v, pie]) => (
          <figure key={v}><Image src={`/gorras/${gorra.slug}-${v}.webp`} alt={`Gorra ${gorra.nombre}, ${pie.toLowerCase()}`} width={800} height={800} sizes="(max-width:900px) 50vw, 25vw" /><figcaption>{pie}</figcaption></figure>
        ))}
      </section>
      <section className="calle"><div className="ancho-max">
        <div className="cabeza"><h2>Siguen en la calle</h2></div>
        <ul className="pared">{otras.map(g => <Cartel key={g.slug} gorra={g} />)}</ul>
      </div></section>
    </>
  );
}
