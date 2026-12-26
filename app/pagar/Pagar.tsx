'use client';

import { useRef, useState, type FormEvent } from 'react';
import BolsaVacia from '@/componentes/BolsaVacia';
import Resumen from '@/componentes/Resumen';
import { useBolsa } from '@/lib/bolsa';
import { enviarPedido, type Pedido } from '@/lib/pedido';

type Campo = keyof Pedido['cliente'];
const campos: { id: Campo; texto: string; tipo: string; auto: string; error: string }[] = [
  { id: 'nombre', texto: 'Nombre y apellido', tipo: 'text', auto: 'name', error: 'Escribe tu nombre.' },
  { id: 'correo', texto: 'Correo', tipo: 'email', auto: 'email', error: 'Escribe un correo válido, como nombre@correo.com.' },
  { id: 'telefono', texto: 'Teléfono', tipo: 'tel', auto: 'tel', error: 'Escribe un teléfono de al menos 7 dígitos.' },
  { id: 'direccion', texto: 'Dirección', tipo: 'text', auto: 'street-address', error: 'Escribe la dirección de entrega.' },
  { id: 'ciudad', texto: 'Ciudad', tipo: 'text', auto: 'address-level2', error: 'Escribe la ciudad.' },
];

const valido = (id: Campo, v: string) =>
  id === 'correo' ? /^\S+@\S+\.\S+$/.test(v) : id === 'telefono' ? v.replace(/\D/g, '').length >= 7 : v.length > 1;

export default function Pagar() {
  const { items, slugs, total } = useBolsa();
  const [errores, setErrores] = useState<Partial<Record<Campo, string>>>({});
  const [aviso, setAviso] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  if (!items.length) return <BolsaVacia />;

  const enviar = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    const cliente = Object.fromEntries(campos.map(c => [c.id, String(datos.get(c.id) ?? '').trim()])) as Pedido['cliente'];
    const malos = campos.filter(c => !valido(c.id, cliente[c.id]));
    setErrores(Object.fromEntries(malos.map(c => [c.id, c.error])));
    setAviso(false);
    if (malos.length) {
      form.current?.querySelector<HTMLInputElement>(`#${malos[0].id}`)?.focus();
      return;
    }
    setEnviando(true);
    const r = await enviarPedido({ gorras: slugs, cliente });
    setEnviando(false);
    if (!r.ok) setAviso(true);
  };

  return (
    <div className="bolsa">
      <form ref={form} onSubmit={enviar} noValidate>
        {campos.map(c => (
          <div className="campo" key={c.id}>
            <label htmlFor={c.id}>{c.texto}</label>
            <input id={c.id} name={c.id} type={c.tipo} autoComplete={c.auto} aria-invalid={!!errores[c.id]} aria-describedby={errores[c.id] ? `${c.id}-error` : undefined} />
            {errores[c.id] && <p className="error" id={`${c.id}-error`}>{errores[c.id]}</p>}
          </div>
        ))}
        <button className="boton ancho" disabled={enviando}>{enviando ? 'Enviando' : 'Hacer el pedido'}</button>
        <div role="alert">{aviso && <p className="aviso">Todavía no podemos cobrar en línea. No se hizo ningún cargo ni se guardaron tus datos, y tus gorras siguen en la bolsa.</p>}</div>
      </form>
      <Resumen items={items} total={total} />
    </div>
  );
}
