'use client';

import { useSyncExternalStore } from 'react';
import { buscarGorra, type Gorra } from './gorras';

// La bolsa vive en el navegador del cliente. Solo guarda qué gorras eligió.
const CLAVE = 'oneofone:bolsa';
const VACIA: string[] = [];
let actual: string[] | null = null;
const oyentes = new Set<() => void>();

const limpiar = (v: unknown): string[] =>
  Array.isArray(v) ? [...new Set(v)].filter((s): s is string => typeof s === 'string' && !!buscarGorra(s) && !buscarGorra(s)!.vendida) : VACIA;

function leer(): string[] {
  if (actual) return actual;
  try {
    actual = limpiar(JSON.parse(localStorage.getItem(CLAVE) ?? '[]'));
  } catch {
    actual = VACIA;
  }
  return actual;
}

function guardar(siguiente: string[]) {
  actual = siguiente;
  try {
    localStorage.setItem(CLAVE, JSON.stringify(siguiente));
  } catch {
    // Sin almacenamiento (modo privado): la bolsa dura lo que dure la página.
  }
  oyentes.forEach(f => f());
}

function suscribir(f: () => void) {
  const otraPestana = (e: StorageEvent) => {
    if (e.key === CLAVE || e.key === null) {
      actual = null;
      f();
    }
  };
  oyentes.add(f);
  window.addEventListener('storage', otraPestana);
  return () => {
    oyentes.delete(f);
    window.removeEventListener('storage', otraPestana);
  };
}

export const meter = (slug: string) => guardar(limpiar([...leer(), slug]));
export const sacar = (slug: string) => guardar(leer().filter(s => s !== slug));

export function useBolsa() {
  const slugs = useSyncExternalStore(suscribir, leer, () => VACIA);
  const items = slugs.map(buscarGorra).filter((g): g is Gorra => !!g);
  return { slugs, items, total: items.reduce((t, g) => t + g.precio, 0) };
}

