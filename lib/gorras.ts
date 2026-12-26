export type Tipo = 'plana' | 'curva' | 'malla';

export type Gorra = {
  slug: string;
  nombre: string;
  /** Precio final en pesos colombianos, con impuestos incluidos si aplican. */
  precio: number;
  tipo: Tipo;
  /** Color del cartel sobre el que se pega. */
  fondo: string;
  frase: string;
  visera: string;
  corona: string;
  bordado: string;
  vendida?: boolean;
};

// Datos de muestra: cambia aquí nombres, precios y textos.
// Al vender una gorra, ponle `vendida: true`.
export const gorras: Gorra[] = [
  { slug: 'camo', nombre: 'One', precio: 149000, tipo: 'plana', fondo: '#ee5a0b', frase: 'Camuflada para que la vean todos.', visera: 'Plana, negra', corona: 'Seis paneles, camuflaje', bordado: 'Naranja con borde negro' },
  { slug: 'roja', nombre: 'Ruido', precio: 119000, tipo: 'plana', fondo: '#f3f1ea', frase: 'Roja entera. No sabe entrar callada.', visera: 'Plana, roja', corona: 'Seis paneles, roja', bordado: 'Firma blanca subrayada' },
  { slug: 'trucker', nombre: 'Esquina', precio: 109000, tipo: 'malla', fondo: '#d9d4c5', frase: 'La de siempre, desde la calle.', visera: 'Curva, azul', corona: 'Frente blanco, malla azul', bordado: 'Rojo y negro' },
  { slug: 'gris', nombre: 'Vago', precio: 119000, tipo: 'plana', fondo: '#f3f1ea', frase: 'Gris cemento con visera roja.', visera: 'Plana, roja', corona: 'Seis paneles, gris', bordado: 'Negro con borde blanco', vendida: true },
  { slug: 'pieza', nombre: 'Única', precio: 159000, tipo: 'plana', fondo: '#1d38cf', frase: 'La de la portada. El nombre lo dice.', visera: 'Plana, naranja', corona: 'Seis paneles, hueso', bordado: 'Rojo con borde negro' },
  { slug: 'hueso', nombre: 'Sin permiso', precio: 125000, tipo: 'curva', fondo: '#d3190f', frase: 'Verde y hueso. Pasa sin preguntar.', visera: 'Curva, verde', corona: 'Seis paneles, hueso', bordado: 'Firma verde subrayada' },
  { slug: 'noche', nombre: 'Uno', precio: 139000, tipo: 'plana', fondo: '#e9b21a', frase: 'Negra de noche, azul por debajo.', visera: 'Plana, azul por debajo', corona: 'Seis paneles, negra', bordado: 'Plata con borde azul' },
  { slug: 'naranja', nombre: 'Cono', precio: 109000, tipo: 'plana', fondo: '#1d38cf', frase: 'Naranja de obra. Se ve de lejos.', visera: 'Plana, negra', corona: 'Seis paneles, naranja', bordado: 'Negro a marcador' },
  { slug: 'denim', nombre: 'Cero', precio: 129000, tipo: 'curva', fondo: '#d9d4c5', frase: 'Azul mezclilla con costura ocre.', visera: 'Curva, azul oscuro', corona: 'Seis paneles, azul', bordado: 'Hueso con borde oscuro', vendida: true },
];

export const buscarGorra = (slug: string) => gorras.find(g => g.slug === slug);

const formato = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });
/** Pesos colombianos, como se escriben en la calle: $149.000 */
export const dinero = (n: number) => `$${formato.format(n)}`;
