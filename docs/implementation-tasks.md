# Tareas de implementacion del Gestor de Tareas ICE

## Objetivo

Dividir el desarrollo del MVP en tareas pequenas, ordenadas y verificables para una aplicacion React + TypeScript + Material UI sin backend.

## Documentacion base

| Documento | Uso |
|---|---|
| `alcance-mvp-todo-inteligente-ice.md` | Requisitos funcionales y criterios de aceptacion. |
| `development-guidelines.md` | Normas tecnicas React, TypeScript y Material UI. |
| `task-creation-flow.mmd` | Flujo de creacion de tarea con IA. |
| `user-navigation-flow.mmd` | Navegacion y jerarquia de pantallas. |
| `app-screens.svg` | Referencia visual de pantallas principales. |

## Orden recomendado

| Orden | Tarea | Resultado |
|---|---|---|
| 1 | Base tecnica y layout principal | App preparada con Material UI y estructura inicial. |
| 2 | Modelo de tareas y calculo ICE | Tipos, utilidades y estado base funcionando. |
| 3 | Listado y acciones de tareas | Dashboard con tareas ordenadas y acciones basicas. |
| 4 | Formulario de creacion y revision ICE | Flujo manual completo para crear una tarea. |
| 5 | Estimacion ICE con IA y estados async | Integracion IA, carga, error y confirmacion final. |

## 1. Base tecnica y layout principal

### Objetivo

Preparar la aplicacion React con TypeScript, Material UI y la estructura minima de carpetas.

### Alcance

- Crear estructura base en `src/`.
- Configurar tema Material UI.
- Crear `AppLayout`.
- Crear `TaskDashboard`.
- Crear `TopAppBar`.
- Mostrar pantalla inicial con titulo y accion principal.

### Componentes sugeridos

| Componente | Responsabilidad |
|---|---|
| `App` | Composicion principal. |
| `AppLayout` | Estructura visual general. |
| `TopAppBar` | Cabecera de la aplicacion. |
| `TaskDashboard` | Pantalla principal. |
| `CreateTaskButton` | Accion para iniciar creacion. |

### Criterios de aceptacion

- La app carga sin errores.
- Se ve una unica pantalla principal.
- Se usa Material UI como base visual.
- Existe un boton visible para crear tarea.
- No hay routing ni backend.

## 2. Modelo de tareas y calculo ICE

### Objetivo

Definir el modelo funcional de tarea y las funciones puras necesarias para calcular y validar ICE.

### Alcance

- Crear tipo `Task`.
- Crear tipo `TaskInput`.
- Crear tipo `IceValues`.
- Implementar calculo `ICE = (Impacto * Confianza) / Esfuerzo`.
- Implementar validacion de valores entre 1 y 10.
- Preparar datos derivados sin duplicar logica.

### Archivos sugeridos

| Archivo | Responsabilidad |
|---|---|
| `src/types/task.ts` | Tipos de tarea. |
| `src/types/ice.ts` | Tipos de valores ICE. |
| `src/utils/ice.ts` | Calculo y validacion ICE. |
| `src/constants/ice.ts` | Limites y valores por defecto. |

### Criterios de aceptacion

- El calculo ICE funciona con valores validos.
- Esfuerzo nunca permite division por cero.
- Los valores fuera de rango se detectan.
- La puntuacion puede mostrarse con uno o dos decimales.
- Las funciones no dependen de React.

## 3. Listado y acciones de tareas

### Objetivo

Implementar el dashboard con listado de tareas, estado vacio, ordenacion por ICE y acciones basicas.

### Alcance

- Gestionar lista de tareas en estado de sesion.
- Mostrar `EmptyState` cuando no hay tareas.
- Mostrar `TaskList` cuando hay tareas.
- Ordenar tareas por ICE de mayor a menor.
- Permitir marcar tarea como completada o pendiente.
- Permitir eliminar tarea.
- Diferenciar visualmente tareas completadas.

### Componentes sugeridos

| Componente | Responsabilidad |
|---|---|
| `TaskListSection` | Seccion de listado o estado vacio. |
| `TaskList` | Renderizado de coleccion ordenada. |
| `TaskItem` | Visualizacion de una tarea. |
| `IceScore` | Presentacion de la puntuacion. |
| `EmptyState` | Mensaje cuando no hay tareas. |

### Criterios de aceptacion

- Las tareas aparecen ordenadas por ICE descendente.
- Las tareas completadas se distinguen visualmente.
- El usuario puede completar y descompletar una tarea.
- El usuario puede eliminar una tarea.
- La app mantiene los datos solo durante la sesion.

## 4. Formulario de creacion y revision ICE

### Objetivo

Crear el flujo manual completo para introducir una tarea, revisar valores ICE y confirmarla.

### Alcance

- Abrir `TaskFormDialog` desde el boton crear.
- Capturar titulo obligatorio.
- Capturar descripcion opcional.
- Capturar Impacto, Confianza y Esfuerzo.
- Recalcular ICE al cambiar valores.
- Validar formulario antes de confirmar.
- Mostrar resumen de tarea confirmada.
- Agregar tarea al listado al confirmar.

### Componentes sugeridos

| Componente | Responsabilidad |
|---|---|
| `TaskFormDialog` | Contenedor del formulario. |
| `TaskForm` | Campos principales de tarea. |
| `IceManualInputs` | Campos de Impacto, Confianza y Esfuerzo. |
| `TaskSummaryDialog` | Confirmacion visual final. |
| `ErrorMessage` | Errores recuperables o de validacion. |

### Criterios de aceptacion

- No se puede guardar sin titulo.
- No se puede guardar sin valores ICE validos.
- El ICE se recalcula al editar los valores.
- El usuario puede cancelar sin crear tarea.
- Al confirmar, la tarea aparece en el listado.

## 5. Estimacion ICE con IA y estados async

### Objetivo

Integrar la estimacion ICE mediante servicio de IA y completar los estados de carga, error, revision y edicion manual.

### Alcance

- Crear `aiService`.
- Crear prompt estructurado para estimar ICE.
- Enviar titulo y descripcion a la API de IA.
- Parsear respuesta JSON.
- Validar Impacto, Confianza y Esfuerzo.
- Rellenar el formulario con la sugerencia.
- Permitir editar manualmente los valores sugeridos.
- Mostrar loading mientras se estima.
- Mostrar error recuperable si falla.
- Permitir continuar manualmente si la IA no responde.

### Componentes y servicios sugeridos

| Pieza | Responsabilidad |
|---|---|
| `AiSuggestionPanel` | Revision de sugerencia IA. |
| `EstimateIceButton` | Accion de estimacion. |
| `IceSuggestionReview` | Presentacion de valores sugeridos. |
| `aiService` | Llamada al proveedor IA. |
| `demoAiService` | Adaptador alternativo para desarrollo. |
| `buildIcePrompt` | Construccion del prompt. |
| `parseAiResponse` | Normalizacion de la respuesta. |

### Criterios de aceptacion

- El usuario puede solicitar una sugerencia ICE con IA.
- El boton muestra estado de carga durante la llamada.
- La sugerencia rellena Impacto, Confianza y Esfuerzo.
- El usuario puede modificar la sugerencia antes de guardar.
- Un error de IA no bloquea la creacion manual.
- La tarea confirmada queda en el listado priorizado.

## Cierre del MVP

El MVP estara completo cuando las cinco tareas esten terminadas y se cumplan los criterios de aceptacion del alcance funcional:

- Crear tareas.
- Calcular ICE manualmente.
- Estimar ICE con IA.
- Revisar y ajustar valores.
- Confirmar tareas.
- Listar tareas por prioridad.
- Completar y eliminar tareas.
- Funcionar sin backend ni autenticacion.
