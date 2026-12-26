import type { Metadata } from 'next';
import Link from 'next/link';
import Legal, { Dato, Vendedor } from '@/componentes/Legal';

export const metadata: Metadata = { title: 'Términos de compra' };

export default function Pagina() {
  return (
    <Legal titulo="Términos de compra">
      <h2>Quién vende</h2>
      <Vendedor />
      <h2>Las gorras</h2>
      <p>De cada gorra hay una sola. Ponerla en la bolsa no la reserva: es tuya cuando se confirma el pago. Si dos personas la pagan a la vez, se la queda el primer pago confirmado y al otro se le avisa de inmediato y se le devuelve todo su dinero.</p>
      <h2>Precio y pago</h2>
      <p>Los precios están en pesos colombianos e incluyen los impuestos que apliquen. Antes de pagar ves el costo del envío y el total. Puedes corregir o cancelar el pedido hasta ese momento.</p>
      <p>Al terminar recibes en tu correo el resumen del pedido. A más tardar el día calendario siguiente te confirmamos que lo recibimos, con el precio total, los gastos de envío, el medio de pago y el plazo de entrega.</p>
      <h2>Entrega</h2>
      <p>Entregamos en Colombia en este plazo: <Dato de="plazoEntrega" />. Nunca pasará de 30 días calendario desde el día siguiente a tu pedido. Si no cumplimos, puedes cancelar la compra y te devolvemos todo en un máximo de 15 días calendario.</p>
      <h2>Tus derechos</h2>
      <p>Puedes retractarte, reclamar la garantía y pedir la reversión del pago. Está explicado en <Link href="/legal/cambios">Cambios y devoluciones</Link>. Nada de lo escrito aquí reduce los derechos que te da la ley.</p>
      <h2>Menores de edad</h2>
      <p>La tienda es para mayores de 18 años. Un menor puede comprar con la autorización y a través de su padre, madre o representante.</p>
      <h2>Marca y diseños</h2>
      <p>Los diseños, las imágenes y los textos propios de la tienda pertenecen a su titular. Comprar una gorra no da permiso para reproducir su diseño.</p>
      <h2>Ley aplicable</h2>
      <p>Aplican las leyes de Colombia, en especial la Ley 1480 de 2011 y la Ley 2439 de 2024.</p>
    </Legal>
  );
}
