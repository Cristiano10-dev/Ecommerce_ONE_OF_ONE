import type { Metadata } from 'next';
import Legal, { Dato, Vendedor } from '@/componentes/Legal';

export const metadata: Metadata = { title: 'Política de tratamiento de datos' };

export default function Pagina() {
  return (
    <Legal titulo="Política de tratamiento de datos">
      <h2>Quién responde por tus datos</h2>
      <Vendedor />
      <h2>Qué datos pedimos y para qué</h2>
      <p>Nombre, correo, teléfono, dirección y ciudad. Los usamos para tomar tu pedido, cobrarlo, facturarlo, entregarlo y atender cambios, garantías y reclamos. No los usamos para publicidad ni los vendemos.</p>
      <p>No guardamos los datos de tu tarjeta: el pago lo procesa una pasarela autorizada.</p>
      <h2>Con quién los compartimos</h2>
      <p>Solo con quienes hacen posible la compra: la pasarela de pago, la transportadora, el servicio de facturación y el proveedor donde se aloja la tienda. Algunos pueden tener servidores fuera de Colombia. También con las autoridades, cuando la ley lo exija.</p>
      <h2>Tus derechos</h2>
      <ul>
        <li>Conocer, actualizar y corregir tus datos.</li>
        <li>Pedir prueba de la autorización que nos diste.</li>
        <li>Saber qué uso les hemos dado.</li>
        <li>Consultarlos gratis.</li>
        <li>Pedir que los borremos o quitarnos la autorización, salvo que debamos conservarlos por ley o por un pedido en curso.</li>
        <li>Quejarte ante la Superintendencia de Industria y Comercio, después de consultarnos o reclamarnos.</li>
      </ul>
      <h2>Cómo ejercerlos</h2>
      <p>El titular de la tienda atiende las solicitudes en <Dato de="correo" />. Escribe tu nombre, qué necesitas y cómo responderte. Las consultas se responden en 10 días hábiles y los reclamos en 15. Si hace falta más tiempo, te avisamos antes de que se venza el plazo: hasta 5 días hábiles más para consultas y 8 para reclamos.</p>
      <h2>Tu navegador</h2>
      <p>La tienda no usa cookies de publicidad ni de medición. Las gorras que pones en la bolsa se guardan solo en tu navegador, y se borran si las quitas o limpias sus datos.</p>
      <h2>Menores de edad</h2>
      <p>No pedimos datos de menores de 18 años.</p>
      <h2>Cuánto tiempo los guardamos</h2>
      <p>Mientras hagan falta para tu pedido y después durante el tiempo que exigen las normas contables, tributarias y de protección al consumidor. Si esta política cambia en algo importante, te avisamos antes.</p>
    </Legal>
  );
}
