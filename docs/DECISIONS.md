# Decisiones

Lo decidido en este proyecto, con su porqué. Una decisión no se vuelve a
discutir sin una entrada nueva que la reemplace; el código y las rules citan su
ID. Formato en `.claude/rules/docs.md`.

## D-1 · Adoptar el estándar frontend-standards

- **Fecha:** 2027-01-01
- **Decisión:** el proyecto sigue el plugin `frontend-standards` 0.3.0 con
  los conjuntos `common`, `ux`, `forms`, `bemit`, `typescript`, `react`, `react-data`
  y `react-forms`.
- **Por qué:** es el estándar de los proyectos personales, y el repo no tenía
  lint, formato ni reglas escritas.
- **Descartado:** adoptar sólo las rules, sin las herramientas que las hacen
  cumplir.

## D-2 · `node_modules` y `.env` salen de git

- **Fecha:** 2027-01-01
- **Decisión:** dejan de versionarse; `.env.example` dice qué variables hacen
  falta. El historial no se reescribe.
- **Por qué:** `node_modules` eran 11,759 archivos que cambiaban con cada
  instalación. Las claves de EmailJS son públicas por diseño (van en el JS del
  sitio), así que no hay un secreto que retirar del historial.
- **Descartado:** reescribir el historial, que obliga a volver a clonar.

## D-3 · Estilos de teléfono primero

- **Fecha:** 2027-01-01
- **Decisión:** los estilos base son los del teléfono y cada punto de quiebre
  suma con `from()`. Stylelint rechaza `max-width`.
- **Por qué:** Carlos dice que el sitio se ve sobre todo en el teléfono.
- **Descartado:** seguir con escritorio primero, como estaba construido.
