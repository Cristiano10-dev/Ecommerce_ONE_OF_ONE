import Link from 'next/link';

export default function Cierre() {
  return (
    <footer className="cierre">
      <nav aria-label="Pie de página">
        <Link href="/gorras">Gorras</Link>
        <Link href="/#como-funciona">Cómo funciona</Link>
        <Link href="/bolsa">Bolsa</Link>
      </nav>
    </footer>
  );
}
