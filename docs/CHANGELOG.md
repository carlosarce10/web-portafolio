# Cambios

Una entrada por integración en `master`, la más reciente arriba. Formato en la
`.claude/rules/docs.md`.

## 2027-01-01 · Teléfono primero, CI y documento de producto (feat/phone-first-and-ci)

- Cada push corre `npm run verify` en GitHub Actions, con Node 24.
- Los estilos parten del teléfono y suman hacia el escritorio (D-3). Quien
  visita el sitio no ve ningún cambio.
- `PRODUCT.md` dice quién visita el sitio, desde dónde y con qué restricciones.

## 2027-01-01 · Estándar frontend-standards y tres arreglos (chore/adopt-frontend-standards)

- El proyecto sigue `frontend-standards` 0.3.0, con lint, estilos, tipos y
  formato en cero y un pre-commit que lo mantiene (D-1).
- `node_modules` y `.env` ya no se versionan (D-2). Sale el código muerto.
- Quien visita el sitio ve el fondo de vidrio (I-4), los enlaces de cada
  proyecto con teclado y en el teléfono (I-6), y los errores del formulario y el
  pie en su idioma (I-2).
