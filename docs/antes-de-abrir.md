# Antes de abrir la tienda en Colombia

Guía preparada en diciembre de 2026. No es asesoría jurídica: un abogado y un contador deben revisar los textos y tu caso. Las cifras hay que confirmarlas en la entidad.

## 1. El nombre (antes de gastar en etiquetas o publicidad)

- [ ] Buscar "One of One", "1/1" y parecidos en el SIPI de la Superintendencia de Industria y Comercio (SIC), clases 25 (gorras y ropa) y 35 (venta).
- [ ] Pedirle concepto a un abogado de marcas. Hay dos riesgos: otros ya usan el nombre en gorras, y la frase describe el producto ("una de una"), lo que puede dificultar el registro.
- [ ] Solicitar la marca a tu nombre. Conviene registrar el nombre junto con el logo.
- [ ] Reservar el dominio y las redes.

## 2. El negocio

- [ ] RUT en la DIAN, con la actividad económica correcta.
- [ ] Matrícula mercantil en la Cámara de Comercio. Preguntar por el beneficio de la Ley 1780 de 2016 para jóvenes.
- [ ] Definir con el contador: IVA, factura electrónica, régimen e ICA de tu municipio.
- [ ] Decidir si vendes como persona natural o con una SAS, que separa tu patrimonio del negocio.
- [ ] Cuenta bancaria del negocio.

## 3. La tienda

- [ ] Llenar `lib/negocio.ts`. La ley pide mostrar nombre, NIT, dirección de notificación, teléfono y correo.
- [ ] Poner fotos de las gorras reales. Las actuales son dibujos en 3D: vender con ellas algo distinto sería información engañosa.
- [ ] Poner precios finales, materiales, medidas y cuidados reales.
- [ ] Hacer revisar las páginas de términos, cambios y datos personales.
- [ ] Conectar la pasarela de pago, el resumen del pedido, el acuse de recibo y el costo de envío.
- [ ] Definir la transportadora y un plazo que puedas cumplir (máximo legal si no se pacta otro: 30 días calendario).
- [ ] Guardar los registros de cada pedido y la prueba de cada autorización de datos.

## 4. El producto

- [ ] Confirmar con la SIC si las gorras (partida 6505) entran en el reglamento andino de etiquetado, Resolución 2109 de 2019, y qué debe decir la etiqueta. No pude confirmarlo.
- [ ] No usar logos, personajes, equipos o frases de otros. Si otra persona dibuja un diseño, firmar una cesión de derechos.

## 5. La seguridad

- [ ] Verificación en dos pasos en GitHub, correo, dominio, banco y pasarela.
- [ ] Decidir si el repositorio pasa a privado: hoy cualquiera puede verlo.
- [ ] Nunca escribir claves en el código. Van como secretos en el servicio donde se publique.
- [ ] Una compra de prueba completa, con devolución, antes de abrir.

## 6. Abrir

- [ ] `npm run lanzamiento` sin pendientes.
- [ ] Cambiar `abierta` a `true` en `lib/negocio.ts`. Hasta entonces los buscadores no muestran la tienda.
