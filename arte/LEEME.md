# Generador de imágenes

Las gorras son modelos 3D dibujados por código. Para crear una nueva:

1. Añádela en `D` dentro de `arte/gorras.mjs` (colores, bordado) y en `C` dentro de `arte/laminas.html` (nombre, color del cartel), y también en la lista `K` de `arte/laminas.mjs`.
2. Instala lo necesario sin guardarlo en el proyecto: `npm i --no-save three playwright @fontsource/modak @fontsource/permanent-marker` y `pip install pillow`.
3. Ejecuta, desde la raíz: `node arte/gorras.mjs`, `node arte/laminas.mjs` y `python3 arte/webp.py`.
4. Añade la gorra a `lib/gorras.ts`.

Si tienes fotos reales, basta con reemplazar los archivos de `public/gorras` con el mismo nombre.
