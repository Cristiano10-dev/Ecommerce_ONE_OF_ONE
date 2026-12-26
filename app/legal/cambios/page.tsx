import type { Metadata } from 'next';
import Legal, { Dato } from '@/componentes/Legal';

export const metadata: Metadata = { title: 'Cambios y devoluciones' };

export default function Pagina() {
  return (
    <Legal titulo="Cambios y devoluciones">
      <h2>Si te arrepientes</h2>
      <p>Tienes 5 días hábiles desde que recibes la gorra para retractarte de la compra, sin explicar por qué. Escribe a <Dato de="correo" /> con tu número de pedido.</p>
      <ul>
        <li>Devuélvela en las mismas condiciones en que la recibiste.</li>
        <li>El transporte de la devolución corre por tu cuenta.</li>
        <li>Te devolvemos todo lo que pagaste, sin descuentos, en un máximo de 15 días calendario desde que nos entregas la gorra y los datos para el reembolso.</li>
      </ul>
      <p>Como hay una sola de cada una, no podemos cambiarla por otra igual. Puedes elegir otra gorra o recibir tu dinero.</p>
      <h2>Si llega con un defecto</h2>
      <p>La gorra tiene garantía legal de un año desde la entrega. Primero la reparamos sin costo, transporte incluido. Si no se puede reparar o la falla se repite, tú eliges entre la devolución del dinero y otra gorra de valor similar.</p>
      <p>La garantía no cubre daños por mal uso, por terceros o por no seguir las instrucciones de cuidado.</p>
      <h2>Reversión del pago</h2>
      <p>Si pagaste por un medio electrónico, puedes pedir que se reverse el pago cuando hubo fraude, no hiciste la compra, no recibiste la gorra, no corresponde a lo que pediste o llegó defectuosa.</p>
      <p>Tienes 5 días hábiles desde que lo supiste, o desde que debiste recibirla, para presentarnos la queja, devolver la gorra si la tienes y avisar a tu banco o al emisor de tu medio de pago.</p>
    </Legal>
  );
}
