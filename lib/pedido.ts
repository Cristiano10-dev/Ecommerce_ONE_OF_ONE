export type Pedido = {
  gorras: string[];
  cliente: { nombre: string; correo: string; telefono: string; direccion: string; ciudad: string };
  /** Prueba de la autorización de datos que exige la Ley 1581 de 2012. */
  autorizacion: { aceptada: true; fecha: string; politica: string };
};

export type Resultado = { ok: true } | { ok: false; motivo: 'sin-conectar' };

/**
 * Único punto donde se conecta el cobro. Todavía no hay pasarela de pago, así
 * que no envía ni guarda nada. Al conectarla, el servidor debe recalcular el
 * precio y comprobar que la gorra siga libre: es una sola. También debe guardar
 * la autorización de datos y mandar al cliente el resumen y el acuse de recibo.
 */
export async function enviarPedido(_pedido: Pedido): Promise<Resultado> {
  return { ok: false, motivo: 'sin-conectar' };
}
