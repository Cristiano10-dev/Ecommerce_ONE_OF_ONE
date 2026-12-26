import Link from 'next/link';

export default function BolsaVacia() {
  return <div className="vacia"><p>No llevas ninguna todavía.</p><Link className="boton" href="/gorras">Ver las gorras</Link></div>;
}
