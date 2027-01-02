# Deuda de código

Contadores que sólo pueden bajar. Un cambio no sube ninguno, y quien salda un
punto lo borra aquí en el mismo cambio. Los números se copian de la salida del
comando, nunca se estiman.

## Contadores

| Contador                                          | Hoy | Cómo se mide                                                  |
| ------------------------------------------------- | --- | ------------------------------------------------------------- |
| Errores de tipos                                  | 0   | `npm run typecheck`                                           |
| Errores del linter                                | 0   | `npm run lint`                                                |
| Errores de Stylelint                              | 0   | `npm run lint:styles`                                         |
| Archivos sin formato                              | 0   | `npm run format:check`                                        |
| Código muerto: archivos, exports y dependencias   | 7   | `npm run lint:dead`                                           |
| Excepciones `*-disable` del linter y de Stylelint | 1   | `grep -rE "(eslint\|oxlint\|stylelint)-disable" src \| wc -l` |

## Puntos abiertos

- Código muerto: `SkillBar.tsx`, `useIntersectionObserver.ts`, `useTheme.ts`,
  `vite.config.d.ts`, la dependencia `date-fns`, el export por defecto de
  `i18n/index.ts` y el tipo `Project` de `ProjectCard.tsx`. Se borran cuando
  Carlos confirme que no los quiere.
- `dist/` está versionado porque Netlify se publica subiéndolo a mano. Cada
  cambio de código lo cambia; se va si el sitio se conecta al repo.
- `globals.scss` reúne todas las capas en un archivo. `itcss.md` pide una
  carpeta por capa y un parcial por bloque.
- La escala de letra tiene un token por cada tamaño que ya había (16): se
  consolida al definir la piel en `DESIGN.md`.
- No hay pruebas automáticas ni CI.

## Evolución

- 2027-01-01: línea base al adoptar `frontend-standards`.
