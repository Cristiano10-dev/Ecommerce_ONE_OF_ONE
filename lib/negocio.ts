// Datos del vendedor. Salen en las páginas legales y en el pie de la tienda.
// Llena cada campo con el dato real; nunca con uno inventado.
export const negocio = {
  marca: 'One of One',
  /** Nombre completo de la persona, o razón social de la empresa. */
  titular: '',
  /** NIT con dígito de verificación. Persona natural: sale en el RUT. */
  nit: '',
  /** Dirección para notificaciones judiciales, la misma del registro mercantil. */
  direccion: '',
  ciudad: '',
  telefono: '',
  correo: '',
  /** Días de entrega que de verdad puedes cumplir, por ejemplo "de 3 a 8 días hábiles". */
  plazoEntrega: '',
  /** Fecha desde la que rigen las políticas, por ejemplo "1 de febrero de 2027". */
  vigencia: '',
};

export type Dato = keyof typeof negocio;

export const nombres: Record<Dato, string> = {
  marca: 'marca', titular: 'nombre del titular', nit: 'NIT', direccion: 'dirección de notificación', ciudad: 'ciudad',
  telefono: 'teléfono', correo: 'correo', plazoEntrega: 'plazo de entrega', vigencia: 'fecha de vigencia',
};

/** Cambia esto a `true` solo cuando `npm run lanzamiento` no muestre pendientes. */
export const abierta = false;

/** Ponlo en `false` cuando las gorras, precios, textos y fotos de la tienda sean los reales. */
export const datosDeMuestra = true;

export const faltantes = () => (Object.keys(negocio) as Dato[]).filter(d => !negocio[d].trim());
