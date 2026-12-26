import Link from 'next/link';

export default function Cierre() {
  return (
    <footer className="cierre">
      <nav aria-label="Pie de página">
        <Link href="/gorras">Gorras</Link>
        <Link href="/#como-funciona">Cómo funciona</Link>
        <Link href="/contacto">Contacto y reclamos</Link>
        <Link href="/legal/cambios">Cambios y devoluciones</Link>
        <Link href="/legal/terminos">Términos</Link>
        <Link href="/legal/privacidad">Datos personales</Link>
        <a href="https://www.sic.gov.co" target="_blank" rel="noopener noreferrer">Superintendencia de Industria y Comercio</a>
      </nav>
    </footer>
  );
}
