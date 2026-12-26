'use client';

import { useState } from 'react';
import { gorras, type Tipo } from '@/lib/gorras';
import Cartel from './Cartel';

const filtros: [Tipo | 'todas', string][] = [['todas', 'Todas'], ['plana', 'Planas'], ['curva', 'Curvas'], ['malla', 'De malla']];

export default function Catalogo() {
  const [tipo, setTipo] = useState<Tipo | 'todas'>('todas');
  const [libres, setLibres] = useState(false);
  const lista = gorras.filter(g => (tipo === 'todas' || g.tipo === tipo) && (!libres || !g.vendida));
  return (
    <>
      <div className="filtros" role="group" aria-label="Filtrar gorras">
        {filtros.map(([t, nombre]) => <button key={t} aria-pressed={tipo === t} onClick={() => setTipo(t)}>{nombre}</button>)}
        <button aria-pressed={libres} onClick={() => setLibres(v => !v)}>Solo disponibles</button>
      </div>
      <p className="oculto" role="status">{lista.length} gorras</p>
      <ul className="pared">{lista.map(g => <Cartel key={g.slug} gorra={g} />)}</ul>
    </>
  );
}
