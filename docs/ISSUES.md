# Issues

Lo encontrado y no arreglado en el cambio en que apareció: bugs, pruebas
intermitentes, dependencias, entorno. Formato en `.claude/rules/docs.md`.

## Abiertos

### 🟡 I-1 · El proyecto usa React 18 y las rules son de React 19

- **Dónde:** `package.json`.
- **Qué pasa:** `react-components.md` pide `ref` como prop, que en React 18 no
  funciona en un componente propio. Hoy ninguno recibe `ref`.

### 🟡 I-2 · Los errores del formulario salen siempre en español

- **Dónde:** `src/utils/validations.ts` y el pie de `Footer.tsx`.
- **Qué pasa:** con el sitio en inglés, la validación y «Todos los derechos
  reservados» siguen en español: no pasan por i18next.

### 🟡 I-3 · Estructura distinta de la de las rules

- **Dónde:** `src/pages/`, `src/routes/index.tsx`.
- **Qué pasa:** las pantallas no se llaman `<Nombre>Page.tsx`, no se cargan con
  `lazy` y la ruta raíz no tiene error boundary.

## Resueltos

Ninguno.
