export default function Etiqueta({ nombre, como: Como = 'b' }: { nombre: string; como?: 'b' | 'h1' }) {
  return (
    <span className="etiqueta">
      <span>Hola, me llamo</span>
      <Como>{nombre}</Como>
    </span>
  );
}
