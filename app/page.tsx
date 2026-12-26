import Link from 'next/link';
import Cartel from '@/componentes/Cartel';
import Portada from '@/componentes/Portada';
import { gorras } from '@/lib/gorras';

export default function Inicio() {
  return (
    <>
      <Portada />
      <section className="calle">
        <div className="ancho-max">
          <div className="cabeza"><h2>Pegadas esta semana</h2><Link className="enlace" href="/gorras">Ver todas</Link></div>
          <ul className="pared con-grande">{gorras.slice(0, 5).map((g, i) => <Cartel key={g.slug} gorra={g} grande={i === 0} />)}</ul>
        </div>
      </section>
      <section className="tachadas" id="como-funciona">
        <div className="ancho-max">
          <div>
            <h2>Se vende y se tacha</h2>
            <p>No hay reposición ni segunda tanda. El nombre queda tachado en la pared y la gorra queda contigo.</p>
          </div>
          <ul>
            {gorras.map(g => (
              <li key={g.slug}>
                <Link href={`/gorras/${g.slug}`} className={g.vendida ? 'muerta' : undefined}>
                  {g.nombre}
                  {g.vendida && <><span className="oculto"> (vendida)</span><svg viewBox="0 0 300 40" preserveAspectRatio="none" fill="none" strokeWidth="11" strokeLinecap="round" aria-hidden="true"><path d="M4 26Q120 2 296 16" /></svg></>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
