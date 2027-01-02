# web-portafolio

Portafolio y CV en línea de Carlos Arce, en español y en inglés, para
reclutadores y equipos técnicos. Se publica en Netlify subiendo `dist/` a mano.
Quién lo usa y en qué condiciones irá en `PRODUCT.md`; cómo se ve, en
`DESIGN.md` (ninguno existe todavía).

## Stack

Versiones en `package.json`; Node, en `.nvmrc`. React 18 con TypeScript y Vite;
React Router; i18next para los dos idiomas; zustand para el tema; React Hook
Form con Zod y EmailJS en el formulario de contacto; framer-motion para las
entradas; Sass; oxlint con reglas tipadas, Prettier y Stylelint. TanStack Query
está montado, pero ninguna pantalla pide datos. No hay pruebas automáticas.

## Comandos

```bash
npm run dev           # servidor de desarrollo
npm run build         # tipos y build de producción en dist/
npm run typecheck     # tipos con tsc, con techo de 0 errores
npm run lint          # oxlint con reglas tipadas, sin avisos
npm run lint:styles   # Stylelint sin avisos
npm run lint:dead     # knip: archivos, exports y dependencias sin uso (contador en TECH-DEBT)
npm run format        # Prettier sobre todo el repo: no lo corras
npm run verify        # formato, lint, estilos, tipos y build
```

Formatea sólo lo que tocaste, `npx prettier --write <archivo>…`, y sólo si el
archivo ya estaba formateado antes de tu cambio: el formato de lo demás va en
un commit aparte.

### Antes de dar por terminado un cambio

1. `npm run verify` en verde. No hay CI: esta es la única comprobación.
2. Ningún contador de `docs/TECH-DEBT.md` sube. Un techo nunca se sube
   para que algo pase.
3. La pantalla, mirada en un navegador en los dos temas y al ancho más angosto
   de `PRODUCT.md` (skill `/frontend-standards:review-screen`). Se mira en
   los dos idiomas.
4. Cuando haya pruebas, un bug arreglado lleva una que falla sin el arreglo,
   comprobado quitando el arreglo.
5. Un cambio en el contenido del CV va en los dos idiomas y en los dos PDF de
   `src/assets/`.

## Estructura

Entre paréntesis, lo que cada carpeta puede importar; oxlint rechaza el resto.

```text
src/
├── main.tsx, App.tsx  # arranque y marco de la app (todo)
├── routes/            # el router (App, pages)
├── pages/             # una pantalla por archivo (todo menos routes)
├── components/        # bloques con contenido (todo menos pages y routes)
│   ├── layout/        # Header y Footer
│   └── ui/            # piezas visuales sin lógica (nada del proyecto)
├── api/               # cliente de TanStack Query (lib)
├── store/, hooks/     # tema (zustand) y hooks propios
├── i18n/, locales/    # i18next y los textos: es/common.json y en/common.json
├── utils/             # lista de proyectos y esquema del formulario
├── styles/            # Sass; lo importa sólo el arranque
└── assets/            # foto y CV en PDF
docs/                  # registros y guías (índice: docs/README.md)
dist/                  # build versionado: es lo que se sube a Netlify
```

Alias: `@/` → `src/`. Imports con `./` dentro de la misma carpeta o hacia
abajo, y todo lo demás con `@/`; nunca `../`.

## Convenciones

- **Comentarios:** explican el porqué en una o dos líneas. El razonamiento
  largo va al registro de decisiones y el código cita su ID.
- **Documentación** (`docs/`, índice en `docs/README.md`): las decisiones van a
  `DECISIONS.md`, una entrada `D-<n>` por decisión, la deuda a `TECH-DEBT.md` con los números de sus comandos, y
  lo que encuentres y no arregles a `ISSUES.md`, en el mismo cambio. El formato
  está en `.claude/rules/docs.md`.
- **Textos de UI:** con i18next, siempre en los dos archivos de `locales/`. El
  español, de tú.
- **Nombres:** identificadores, archivos, carpetas y commits en inglés; el
  contenido, en español.
- **Archivos:** componentes `PascalCase.tsx`, hooks `useAlgo.ts`, el resto
  `camelCase.ts`; carpetas en kebab-case. Sin archivos barril.
- **Excepciones de lint:** siempre con su motivo,
  `// eslint-disable-next-line <regla> -- <motivo>` (oxlint lee la misma forma).
- **Reglas nuevas:** una regla, práctica o paso nuevo se añade donde dice «Dónde
  vive cada instrucción», en el mismo cambio.
- **Agentes externos** (Codex y similares) leen `AGENTS.md`: este archivo entero
  y, antes de editar uno, cada rule cuyo `paths` coincida. Si cambia una regla
  que lo afecta, se revisa `AGENTS.md` en el mismo cambio.

## Git

**No commitear sin confirmación explícita**: deja los cambios en el working
tree, enumera lo que cambió y pregunta (`.claude/settings.json` lo pide para
`git commit`, `push` y `merge`, y niega `--no-verify` y `push --force`).

- Confirmar es que la persona lo diga en ese momento y sobre esos cambios; no lo
  es un «sigue», un «está bien», el CI en verde ni un permiso anterior. Lo mismo
  vale para lo que sale de tu máquina o no se deshace solo: push, ramas
  remotas, PR, borrar archivos que no creaste.
- **Trunk-based:** una rama corta desde `master` por cambio (`feat/`, `fix/`) y
  commits separados por tema. El pre-commit (husky y lint-staged) formatea y lintea lo que entra; si falla,
  se arregla la causa. Un commit que sólo reformatea va solo, y su SHA entra en
  `.git-blame-ignore-revs` en el commit siguiente. Si se integra por PR con
  squash o con rebase, ese commit va en su propio PR, y su SHA, en el
  siguiente, leído de la rama principal después de integrar: el de la rama
  corta no está en ella, y `git blame` no avisa. GitHub lee ese archivo
  solo; para que `git blame` lo lea en tu clon, una vez y sólo si el archivo
  existe (sin él, `git blame` falla):
  `git config blame.ignoreRevsFile .git-blame-ignore-revs`.
- **Integrar sin sorpresas:** `git merge --no-ff --no-commit <rama>` sobre
  `master` al día, con su entrada en `docs/CHANGELOG.md`; se verifica y se cierra con
  `merge: <qué>`. El paso a paso está en la skill `/frontend-standards:ship`.
- Conventional Commits, **sólo el asunto** (`type(scope): description`), sin
  cuerpo salvo que se pida y **sin líneas de atribución** (`attribution` vacío
  en `.claude/settings.json`).

## Dónde vive cada instrucción

| Si la instrucción…                       | Va en                                                                                          |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Aplica a todo el repo                    | Este archivo                                                                                   |
| Aplica a un tipo de archivo o carpeta    | `.claude/rules/<tema>.md`, con `paths`; si la rule viene de `frontend-standards`, en el plugin |
| Es un procedimiento con pasos            | Una skill                                                                                      |
| No debe depender del criterio del modelo | Un permiso en `.claude/settings.json`, o una regla del linter o de Stylelint                   |
| Ya la verifica una herramienta           | Una línea que nombra la herramienta                                                            |
| Es sólo tuya                             | `CLAUDE.local.md` o `~/.claude/`                                                               |

Rules de `.claude/rules/` (conjuntos en `.claude/standard.json`): diseño
(`access`, `buttons`, `cards`, `charts`, `color`, `kit`, `motion`, `pages`,
`states`, `type`, `voice`, `forms`, `bem`, `itcss`, `responsive`), código
(`code`, `typescript`, `react-components`, `react-hooks`, `react-state`,
`react-structure`, `react-data`, `react-forms`), pruebas (`tests`,
`react-tests`) y `docs` · propias del proyecto (`project`): ninguna todavía.

**Si una rule propia contradice una de `frontend-standards`, manda la propia.**
En pruebas, sobre las dos manda `docs/TESTING.md`.
Cada diferencia tiene su entrada en el registro de decisiones, que nombra las
dos rules. Lo que valga también para otros proyectos se cambia en el plugin.
