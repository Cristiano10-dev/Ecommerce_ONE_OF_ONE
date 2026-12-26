import Link from 'next/link';

export default function NoEsta() {
  return <section className="calle alta"><div className="ancho-max"><div className="cabeza"><h1>Esta pared está vacía</h1></div><Link className="boton" href="/gorras">Ver las gorras</Link></div></section>;
}
