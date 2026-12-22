# DP-600 · App de estudio

> **Nuevo:** sección **DP-700 · Fabric Data Engineer Associate** en [`dp700/`](dp700/) (botón *DP-700 →* en la cabecera). Roadmap, las 5 rutas oficiales del curso DP-700T00-A (21 módulos, 162 unidades con enlace a Learn), las 54 habilidades de la guía (19/10/2026) con su equivalente en el curso y su documentación oficial, 9 complementos para lo que el curso no cubre, recursos oficiales y progreso propio (`dp700.estudio.v1`). Árbol completo en [`docs/ARBOL_DP-700.md`](docs/ARBOL_DP-700.md).

App web estática para preparar el examen **DP-600: Implementing Analytics Solutions Using Microsoft Fabric** (Microsoft Certified: Fabric Analytics Engineer Associate).

El temario sigue la [guía de estudio oficial de Microsoft Learn](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-600), en su versión **Skills measured as of October 19, 2026** (página revisada el 29/11/2026): **3 dominios, 7 secciones y 41 habilidades**.

| Dominio | Peso | Secciones |
|---|---|---|
| Maintain a data analytics solution | 25–30% | Implement security and governance · Maintain the analytics development lifecycle |
| Prepare data | 45–50% | Get data · Transform data · Query and analyze data |
| Implement and manage semantic models | 25–30% | Design and build semantic models · Optimize enterprise-scale semantic models |

## Qué incluye

- **Temario**: dominios con su peso, notas de estudio por sección, estado por habilidad (Pendiente / Estudiando / Dominado), notas personales y, en cada habilidad, **los enlaces a la documentación oficial de Microsoft Learn que la cubre** (198 enlaces a 186 páginas distintas, cada uno con su versión en español).
- **Teoría**: 37 módulos. Los 33 de Microsoft Learn (Course Syllabus oficial DP-600T00-A y rutas de apoyo) replican la estructura de Microsoft Learn (objetivos, unidades, enlaces a cada unidad) con resumen propio en español. Además, 4 módulos de *complementos* (MX1–MX4) desarrollan lo que el syllabus no cubre a fondo: seguridad y gobierno, obtener datos y OneLake integration, consultas con Visual query editor/SQL/KQL/DAX, y Direct Lake (on OneLake vs. on SQL, framing, fallback).
- **Práctica**: 156 preguntas repartidas según el peso de cada dominio, con explicación y enlace a la documentación oficial que la respalda. Modos "solo no respondidas" y "solo falladas".
- **Simulacro**: 50 preguntas en 100 minutos (la duración del examen real), con el reparto de los pesos oficiales y revisión al final.
- **Progreso**: avance y precisión por dominio, secciones a reforzar, historial de simulacros, exportar/importar.
- **Recursos**: todos los enlaces de la guía de estudio (práctica oficial, sandbox, puntuación, renovación, comunidad, vídeos) y el índice completo de documentación por habilidad.

## Uso

Abre `index.html` en el navegador (funciona sin servidor) o publícalo con GitHub Pages.
El progreso se guarda en `localStorage` (clave `dp600.estudio.v2`). Usa Exportar/Importar en la pestaña Progreso para moverlo de equipo.
Al abrir la app con progreso del temario anterior (`v1`), se conservan las lecciones leídas y el historial de simulacros. El estado de las habilidades y las respuestas empiezan de cero porque cambiaron las habilidades y el banco de preguntas.

## Estructura

```
index.html              # la app (HTML + CSS + JS, sin dependencias)
data/temario.js         # dominios, secciones, notas, habilidades y documentación oficial por habilidad
data/temario_es.js      # traducción al español de dominios, secciones y habilidades
data/preguntas_d1.js    # banco de preguntas del dominio 1
data/preguntas_d2.js    # banco de preguntas del dominio 2
data/preguntas_d3.js    # banco de preguntas del dominio 3
data/preguntas.js       # ensambla el banco (id estables por sección: s4-07…)
data/teoria_*.js        # teoría por ruta y módulo (lakehouse, warehouse, semantico, gestion, syllabus, complementos)
data/unidades.js        # unidades oficiales de cada módulo de Learn
data/traducciones.js    # títulos de módulos y unidades en español
```

## Añadir contenido

- **Preguntas**: añade una fila al final de la sección correspondiente en `data/preguntas_dN.js` con `[sección, pregunta, [opciones], [índices correctos], explicación, documentación]`. La documentación es una ruta de `learn.microsoft.com/en-us/` (por ejemplo `fabric/governance/impact-analysis`) o una URL completa. Con dos o más índices correctos, la pregunta pasa a ser de selección múltiple. Añádelas al final de su sección para no cambiar los id de las existentes.
- **Versión de caché**: al publicar cambios, sube el número `?v=` de las etiquetas `<script>` de `index.html` para que los navegadores no mezclen archivos nuevos y antiguos.
- **Temario**: si Microsoft actualiza la guía, edita `data/temario.js` (habilidades y `docs`), `data/temario_es.js` y los campos `actualizado` (fecha del temario) y `revisado` (fecha de la última revisión).
- **Teoría**: cada módulo declara en `habilidades` los id de las habilidades que cubre (`s1.1` … `s7.5`).

## Verificación de enlaces

Todos los enlaces a learn.microsoft.com del temario, las preguntas, la teoría (incluidas las 255 unidades de los módulos) y los recursos se comprobaron el 29/11/2026: 505 URL respondieron 200 y existen los anclajes (#) usados. Los enlaces aka.ms y de comunidad se copiaron tal cual de la guía de estudio oficial.

## Auditoría frente a la ruta oficial (29/11/2026)

Se comparó la pestaña Teoría con el curso oficial **DP-600T00-A** que enlaza la página de certificación ("Prepare for the exam"), usando el catálogo y las páginas de Microsoft Learn:

- **Rutas:** las 5 en el mismo orden (Explore analytics data stores → Design and transform analytics data → Design and manage semantic models → Prepare AI-ready analytics data → Secure and govern analytics data).
- **Módulos:** los 21 en el mismo orden dentro de cada ruta (5 + 5 + 5 + 3 + 3).
- **Unidades:** las 168 con la misma URL, el mismo orden y el mismo título oficial, incluidos los nombres exactos de las evaluaciones ("Module assessment", "Knowledge check", "Check your knowledge") y de los ejercicios. Resultado de la comparación automática: 0 diferencias.
- **Objetivos de aprendizaje:** coinciden con los de cada módulo (traducidos).
- **Contenido:** cada lección se contrastó con los apartados (h2/h3) de su unidad oficial y se añadieron los subtemas que faltaban (por ejemplo, clones de tabla, tablas de staging, Lakehouse Query Explorer, update policies de KQL, SCD tipo 6, junk dimensions, Modern Query Evaluator, query scale-out, SemPy, agregaciones automáticas). Donde el módulo de formación y la documentación no coinciden, se sigue la documentación y se indica en la lección.

## Nota sobre el contenido

Las lecciones son resúmenes propios (no copia del texto de Microsoft), contrastados con la documentación oficial. Para el texto completo, los laboratorios y las evaluaciones, usa los enlaces a Microsoft Learn de cada módulo y habilidad.

## Aviso

Las preguntas están redactadas para practicar y no son preguntas reales del examen. Contrasta siempre con la guía oficial vigente.

## Estructura de la Teoría (Course Syllabus DP-600T00-A)

La Teoría sigue el árbol de "Prepare for the exam" de la página de certificación, en este orden:

1. Explore analytics data stores in Microsoft Fabric
2. Design and transform analytics data in Microsoft Fabric
3. Design and manage semantic models in Microsoft Fabric
4. Prepare AI-ready analytics data in Microsoft Fabric
5. Secure and govern analytics data in Microsoft Fabric

Al final, el grupo "Material de apoyo" reúne los módulos de rutas anteriores y los complementos MX1–MX4. Los módulos M12, M20 y M23 cubren temas del temario anterior (capacidad, monitorización, administración del tenant) y quedan como lectura de contexto. Los módulos de IA (Fabric IQ) son recientes y no figuran en las habilidades de la guía.

## Pestaña Site

Muestra la fecha de actualización y el historial de commits. Lee GitHub en vivo y, sin conexión, usa la instantánea `data/historial.js`. Para regenerarla antes de un commit: `sh tools/gen_historial.sh`.
