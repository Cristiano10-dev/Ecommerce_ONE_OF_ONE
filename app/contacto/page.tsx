import type { Metadata } from 'next';
import Legal, { Dato, Vendedor } from '@/componentes/Legal';

export const metadata: Metadata = { title: 'Contacto y reclamos' };

export default function Pagina() {
  return (
    <Legal titulo="Contacto y reclamos">
      <Vendedor />
      <h2>Peticiones, quejas y reclamos</h2>
      <p>Escribe a <Dato de="correo" /> con tu nombre, el número de pedido y qué pasó. Te confirmamos la fecha y la hora en que lo recibimos, para que puedas hacerle seguimiento, y respondemos en un máximo de 15 días hábiles.</p>
      <p>Si no quedas conforme, puedes acudir a la <a href="https://www.sic.gov.co" target="_blank" rel="noopener noreferrer">Superintendencia de Industria y Comercio</a>, la autoridad que protege al consumidor en Colombia.</p>
    </Legal>
  );
}
