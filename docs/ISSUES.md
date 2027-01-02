# Issues

Lo encontrado y no arreglado en el cambio en que apareció: bugs, pruebas
intermitentes, dependencias, entorno. Formato en `.claude/rules/docs.md`.

## Abiertos

### 🟡 I-1 · El proyecto usa React 18 y las rules son de React 19

- **Dónde:** `package.json`.
- **Qué pasa:** `react-components.md` pide `ref` como prop, que en React 18 no
  funciona en un componente propio. Hoy ninguno recibe `ref`.

### 🟡 I-3 · Estructura distinta de la de las rules

- **Dónde:** `src/pages/`, `src/routes/index.tsx`.
- **Qué pasa:** las pantallas no se llaman `<Nombre>Page.tsx`, no se cargan con
  `lazy` y la ruta raíz no tiene error boundary.

### 🟡 I-5 · Falta el favicon

- **Dónde:** `index.html` y `public/`.
- **Qué pasa:** el navegador pide `/favicon.ico` y no existe.

## Resueltos

- I-4 · El efecto de vidrio no pinta su fondo — 2110124, 2027-01-01
- I-6 · Los botones de un proyecto no se ven con el teclado ni en táctil — 83b28dc, 2027-01-01
- I-2 · Los errores del formulario salen siempre en español — ac77684, 2027-01-01
