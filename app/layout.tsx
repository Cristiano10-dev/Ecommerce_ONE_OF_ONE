import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource/sedgwick-ave-display/latin-400.css';
import '@fontsource/barlow/latin-500.css';
import '@fontsource/barlow/latin-600.css';
import '@fontsource/barlow-condensed/latin-800.css';
import './globals.css';
import Barra from '@/componentes/Barra';
import Cierre from '@/componentes/Cierre';
import { abierta } from '@/lib/negocio';

export const metadata: Metadata = {
  // Mientras la tienda no esté abierta, los buscadores no la muestran.
  robots: abierta ? undefined : { index: false, follow: false },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITIO ?? 'http://localhost:3000'),
  title: { default: 'One of One, gorras de una sola pieza', template: '%s | One of One' },
  description: 'Gorras hechas de una en una. Cuando se vende, se tacha y no vuelve.',
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <a className="saltar" href="#contenido">Saltar al contenido</a>
        <Barra />
        <main id="contenido">{children}</main>
        <Cierre />
      </body>
    </html>
  );
}
