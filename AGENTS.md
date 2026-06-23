# AGENTS.md

## Funcion de este archivo

- Este archivo guia a Codex dentro de este repositorio.
- No duplica las reglas globales del usuario ni la documentacion funcional del proyecto.
- Para estilo de codigo, planificacion, control de alcance, dependencias y comentarios, aplicar el AGENTS.md global del usuario.
- Para decisiones de producto y arquitectura del MVP, consultar los documentos de `docs/` antes de implementar.
- Si este archivo y la documentacion de `docs/` entran en conflicto, priorizar la documentacion especifica indicada en cada seccion.
- Si la documentacion de `docs/` y el AGENTS.md global entran en conflicto, pedir confirmacion antes de cambiar el alcance o anadir dependencias.

## Documentos fuente

- `docs/alcance-mvp-todo-inteligente-ice.md`: fuente principal para alcance funcional, reglas ICE, estados esperados, restricciones del MVP y criterios de aceptacion.
- `docs/development-guidelines.md`: fuente principal para estructura de carpetas, nombres, componentes, hooks, estado, servicios, errores y librerias aprobadas.
- `docs/task-creation-flow.mmd`: fuente para el flujo esperado de creacion, estimacion IA, validacion, confirmacion y retorno al dashboard.
- `docs/user-navigation-flow.mmd`: fuente para jerarquia conceptual de pantallas, componentes y acciones.
- `docs/app-screens.svg`: referencia visual para layout, estados principales y uso de Material UI.
- `docs/implementation-tasks.md`: usar solo como orientacion de orden de trabajo; no tratarlo como regla permanente.

## Como trabajar en este repo

- Leer primero `docs/alcance-mvp-todo-inteligente-ice.md` cuando el cambio afecte comportamiento funcional.
- Leer primero `docs/development-guidelines.md` cuando el cambio afecte estructura, nombres, componentes, estado o servicios.
- Revisar los flujos Mermaid cuando el cambio toque navegacion, creacion de tareas o estados del formulario.
- Revisar el SVG cuando el cambio toque layout, jerarquia visual o estados de UI.
- Mantener las decisiones alineadas con el MVP documentado.
- No convertir posibles mejoras futuras en requisitos de implementacion.
- No convertir tareas de `implementation-tasks.md` en reglas permanentes del repositorio.
- No inventar arquitectura, pantallas, carpetas o servicios que no esten justificados por los documentos fuente.
- Si hace falta decidir entre dos alternativas documentadas, elegir la mas simple y la que preserve una sola pantalla.
- Si aparece una inconsistencia, documentarla como observacion o preguntarla; no resolverla con arquitectura nueva por cuenta propia.

## Alcance del AGENTS del repo

- Este archivo no redefine clean code, comentarios, planificacion ni gestion de dependencias ya cubiertos por el AGENTS.md global.
- Este archivo no copia listas de requisitos ya presentes en `alcance-mvp-todo-inteligente-ice.md`.
- Este archivo no copia tablas tecnicas ya presentes en `development-guidelines.md`.
- Este archivo solo debe contener reglas estables de coordinacion y referencias a fuentes del proyecto.
- Mantener este archivo breve y util para futuras sesiones de Codex.

## Reglas de implementacion especificas

- La aplicacion debe seguir siendo un MVP didactico de React, TypeScript y Material UI segun `docs/alcance-mvp-todo-inteligente-ice.md`.
- La experiencia debe conservarse como una unica pantalla mientras la documentacion no indique lo contrario.
- Los datos deben mantenerse en sesion, sin backend ni persistencia real obligatoria.
- La estimacion con IA debe poder fallar sin bloquear la creacion manual de tareas.
- Cualquier manejo de API key debe respetar la advertencia del alcance funcional: no persistirla ni subirla al repositorio.
- Las reglas de estructura, nombres y organizacion tecnica deben tomarse de `docs/development-guidelines.md`.
- Las reglas de validacion, calculo ICE y alcance excluido deben tomarse de `docs/alcance-mvp-todo-inteligente-ice.md`.
- Los flujos de dialogo, confirmacion y retorno al listado deben seguir los Mermaid cuando existan dudas.
- Las referencias visuales del SVG son orientativas, pero el resultado debe seguir Material UI y los estados documentados.

## Orden de consulta recomendado

- Cambio funcional: alcance MVP, flujo Mermaid relacionado, guidelines tecnicas.
- Cambio visual: SVG, alcance MVP, guidelines tecnicas.
- Cambio de servicios o IA: alcance MVP, guidelines tecnicas, flujo de creacion.
- Cambio de estructura de archivos: guidelines tecnicas, alcance MVP.
- Cambio de tareas o priorizacion: alcance MVP, flujo de creacion, flujo de navegacion.
- Cambio de documentacion: este archivo, documento afectado, AGENTS.md global.

## Observaciones arquitectonicas

- `user-navigation-flow.mmd` menciona `Ruta /`, mientras el alcance excluye routing con varias paginas; tratar `/` como entrada conceptual salvo que se cree router por una decision explicita.
- `alcance-mvp-todo-inteligente-ice.md` menciona formulario en pantalla principal y los flujos mencionan `TaskFormDialog`; ambas opciones son compatibles si se mantiene una sola experiencia principal.
- Gemini API aparece como propuesta didactica, no como obligacion de acoplar el proyecto a un proveedor si se documenta una alternativa equivalente dentro del alcance.
- `implementation-tasks.md` contiene componentes y archivos sugeridos; no todos son obligatorios si una implementacion mas simple cumple el alcance y las guidelines.
