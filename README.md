# One of One

Tienda de gorras de una sola pieza (parte del cliente). Next.js y React.

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

Al publicarla, define `NEXT_PUBLIC_SITIO` con la dirección del sitio.

- `lib/gorras.ts`: las gorras, con precio, textos y `vendida: true` cuando se venden. Los datos actuales son de muestra.
- `lib/bolsa.ts`: la bolsa, guardada en el navegador del cliente.
- `lib/pedido.ts`: donde se conectará el cobro. **Todavía no cobra ni envía pedidos.**
- `app/`: las páginas. `componentes/`: las piezas.
- `arte/`: el generador de imágenes. Ver `arte/LEEME.md`.

El efecto de puntos es Dither Veil, de [React Bits](https://reactbits.dev) (licencia en `componentes/DitherVeil.LICENSE.md`): se puede usar en la tienda, pero no revender el componente.
