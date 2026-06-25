# Development Guidelines

## Estructura de carpetas

| Regla | Norma                                                                   |
| ----- | ----------------------------------------------------------------------- |
| 1     | Mantener una estructura plana mientras el proyecto sea pequeno.         |
| 2     | Agrupar por responsabilidad tecnica, no por tipo visual.                |
| 3     | Usar `components/` para piezas reutilizables de UI.                     |
| 4     | Usar `features/` solo si una funcionalidad crece.                       |
| 5     | Usar `hooks/` para hooks reutilizables.                                 |
| 6     | Usar `services/` para integraciones externas.                           |
| 7     | Usar `utils/` para funciones puras sin React.                           |
| 8     | Usar `types/` para tipos compartidos.                                   |
| 9     | Evitar carpetas vacias o preventivas.                                   |
| 10    | Crear una carpeta nueva solo si hay al menos dos archivos relacionados. |

| Carpeta          | Uso permitido                                        |
| ---------------- | ---------------------------------------------------- |
| `src/components` | Componentes UI reutilizables.                        |
| `src/features`   | Bloques funcionales con componentes y hooks propios. |
| `src/hooks`      | Hooks compartidos entre varias partes.               |
| `src/services`   | Clientes API y adaptadores externos.                 |
| `src/utils`      | Calculos, formateos y helpers puros.                 |
| `src/types`      | Tipos TypeScript globales o compartidos.             |
| `src/constants`  | Constantes de dominio o UI.                          |
| `src/theme`      | Configuracion de Material UI.                        |
| `src/assets`     | Recursos estaticos locales.                          |
| `src/pages`      | Pantallas de alto nivel si el proyecto crece.        |

## Convenciones de nombres

| Regla | Norma                                                       |
| ----- | ----------------------------------------------------------- |
| 1     | Componentes en `PascalCase`.                                |
| 2     | Hooks en `camelCase` y prefijo `use`.                       |
| 3     | Funciones y variables en `camelCase`.                       |
| 4     | Tipos e interfaces en `PascalCase`.                         |
| 5     | Constantes globales en `SCREAMING_SNAKE_CASE`.              |
| 6     | Archivos de componente en `PascalCase.tsx`.                 |
| 7     | Archivos no visuales en `camelCase.ts`.                     |
| 8     | Evitar nombres genericos como `Helper`, `Manager` o `Data`. |
| 9     | Nombrar segun responsabilidad, no segun implementacion.     |
| 10    | Usar nombres en ingles para codigo y tipos.                 |

| Elemento     | Ejemplo de nombre   |
| ------------ | ------------------- |
| Componente   | `TaskForm`          |
| Hook         | `useTasks`          |
| Servicio     | `aiService`         |
| Tipo         | `Task`              |
| Funcion pura | `calculateIceScore` |
| Constante    | `ICE_SCORE_LIMITS`  |
| Handler      | `handleCreateTask`  |
| Booleano     | `isLoading`         |
| Error        | `apiError`          |
| Props        | `TaskItemProps`     |

## Organizacion de componentes con sus responsabilidades

| Regla | Norma                                                       |
| ----- | ----------------------------------------------------------- |
| 1     | Un componente debe tener una responsabilidad principal.     |
| 2     | Separar componentes de formulario, lista e item.            |
| 3     | Mantener la logica de negocio fuera del JSX cuando crezca.  |
| 4     | Pasar datos por props en proyectos pequenos.                |
| 5     | Evitar componentes contenedores sin necesidad clara.        |
| 6     | No duplicar markup complejo entre componentes.              |
| 7     | Usar Material UI como base visual principal.                |
| 8     | Evitar estilos inline salvo valores dinamicos simples.      |
| 9     | Extraer componentes solo cuando reduzcan complejidad real.  |
| 10    | Mantener componentes por debajo de un tamano facil de leer. |

| Tipo de componente | Responsabilidad                           |
| ------------------ | ----------------------------------------- |
| `App`              | Composicion principal y estado raiz.      |
| `TaskForm`         | Entrada, validacion local y envio.        |
| `TaskList`         | Renderizado de colecciones ordenadas.     |
| `TaskItem`         | Visualizacion y acciones de una tarea.    |
| `IceScore`         | Presentacion de puntuacion ICE.           |
| `ErrorMessage`     | Mostrar errores recuperables.             |
| `LoadingButton`    | Accion con estado de carga.               |
| `EmptyState`       | Estado sin datos.                         |
| `RuntimeConfig`    | Configuracion temporal de ejecucion.      |
| `Layout`           | Estructura visual general si se necesita. |

## Uso de hooks

| Regla | Norma                                                                    |
| ----- | ------------------------------------------------------------------------ |
| 1     | Usar `useState` para estado local simple.                                |
| 2     | Usar `useMemo` solo para calculos derivados costosos o listas ordenadas. |
| 3     | Usar `useCallback` solo si evita renders o dependencias inestables.      |
| 4     | Evitar `useEffect` para derivar estado calculable.                       |
| 5     | Usar `useEffect` para sincronizacion externa.                            |
| 6     | Crear hooks custom solo si encapsulan una regla reutilizable.            |
| 7     | No mezclar llamadas API y renderizado en el mismo bloque.                |
| 8     | Mantener dependencias de hooks completas y explicitas.                   |
| 9     | Evitar hooks custom prematuros.                                          |
| 10    | Un hook custom debe devolver una API pequena y predecible.               |

| Hook            | Uso recomendado                             |
| --------------- | ------------------------------------------- |
| `useState`      | Formularios y flags simples.                |
| `useMemo`       | Ordenacion por ICE.                         |
| `useEffect`     | Carga inicial o efectos externos.           |
| `useRef`        | Valores mutables sin render.                |
| `useReducer`    | Estado local con varias transiciones.       |
| `useTasks`      | Gestion reutilizable de tareas si crece.    |
| `useAiEstimate` | Flujo de estimacion con IA si se reutiliza. |
| `useTheme`      | Lectura del tema MUI.                       |
| `useMediaQuery` | Ajustes responsive puntuales.               |
| `useId`         | Identificadores accesibles.                 |

## Gestion del estado

| Regla | Norma                                                          |
| ----- | -------------------------------------------------------------- |
| 1     | Mantener el estado lo mas cerca posible de quien lo usa.       |
| 2     | Usar estado raiz solo para datos compartidos.                  |
| 3     | Escalar a Context solo si el paso por props deja de ser claro. |
| 4     | Calcular datos derivados en vez de duplicarlos.                |
| 5     | Guardar en estado solo datos editables o externos.             |
| 6     | Mantener formularios como estado local.                        |
| 7     | Separar estado de datos, carga y error.                        |
| 8     | No mutar arrays ni objetos existentes.                         |
| 9     | Preferir funciones puras para transformar estado.              |
| 10    | Documentar cualquier estado que no sea evidente.               |

| Tipo de estado         | Ubicacion recomendada         |
| ---------------------- | ----------------------------- |
| Lista de tareas        | `App` o `useTasks`.           |
| Campos del formulario  | `TaskForm`.                   |
| Carga de IA            | `TaskForm` o `useAiEstimate`. |
| Error de IA            | `TaskForm` o `useAiEstimate`. |
| Configuracion temporal | `App` o componente dedicado.  |
| Ordenacion derivada    | `useMemo`.                    |
| Puntuacion ICE         | Funcion derivada.             |
| Estado completado      | Dentro de cada tarea.         |
| Tema MUI               | `theme/`.                     |
| Datos derivados        | Calcular bajo demanda.        |

## Gestion de llamadas API

| Regla | Norma                                                               |
| ----- | ------------------------------------------------------------------- |
| 1     | Centralizar llamadas externas en `services/`.                       |
| 2     | No llamar APIs directamente desde componentes grandes.              |
| 3     | Tipar entrada y salida de cada servicio.                            |
| 4     | Validar la respuesta antes de usarla.                               |
| 5     | Convertir respuestas externas a tipos internos.                     |
| 6     | Mantener prompts fuera del JSX.                                     |
| 7     | Gestionar secretos segun el alcance funcional.                      |
| 8     | Usar timeout o control de cancelacion si la llamada puede colgarse. |
| 9     | Devolver errores controlados desde el servicio.                     |
| 10    | Preparar fallback demo solo como adaptador alternativo.             |

| Pieza                 | Responsabilidad                        |
| --------------------- | -------------------------------------- |
| `aiService`           | Invocar proveedor IA.                  |
| `demoAiService`       | Adaptador alternativo para desarrollo. |
| `estimateIceFromText` | Caso de uso de estimacion.             |
| `parseAiResponse`     | Convertir JSON externo.                |
| `validateIceValues`   | Validar rango 1-10.                    |
| `buildIcePrompt`      | Construir prompt.                      |
| `ApiError`            | Error controlado.                      |
| `AiEstimate`          | Tipo de salida normalizada.            |
| `TaskInput`           | Tipo de entrada funcional.             |
| `fetch`               | Cliente HTTP por defecto.              |

## Manejo de errores y cargas

| Regla | Norma                                                         |
| ----- | ------------------------------------------------------------- |
| 1     | Cada llamada async debe tener `loading`, `error` y resultado. |
| 2     | Mostrar carga junto a la accion que la inicia.                |
| 3     | Deshabilitar botones durante envios duplicables.              |
| 4     | Mostrar errores recuperables en la interfaz.                  |
| 5     | No mostrar errores tecnicos crudos al usuario.                |
| 6     | Registrar detalles tecnicos solo en desarrollo.               |
| 7     | Permitir reintentar llamadas fallidas.                        |
| 8     | Mantener datos existentes si falla una actualizacion.         |
| 9     | Validar antes de llamar a la API.                             |
| 10    | Usar mensajes breves y accionables.                           |

| Caso                   | Comportamiento esperado                  |
| ---------------------- | ---------------------------------------- |
| Sin tareas             | Mostrar estado vacio.                    |
| Estimando ICE          | Boton en carga y formulario estable.     |
| API no disponible      | Mostrar error recuperable.               |
| API falla              | Mostrar error y permitir edicion manual. |
| JSON invalido          | Mostrar error de respuesta no valida.    |
| Valores fuera de rango | Aplicar la regla funcional definida.     |
| Guardado invalido      | Bloquear envio y marcar campos.          |
| Eliminacion            | Actualizar UI inmediatamente.            |
| Completar tarea        | Actualizar estado local.                 |
| Error inesperado       | Mensaje generico y log en desarrollo.    |

## Librerias aprobadas

| Regla | Norma                                                       |
| ----- | ----------------------------------------------------------- |
| 1     | Usar el minimo numero posible de dependencias.              |
| 2     | React y TypeScript son base obligatoria.                    |
| 3     | Material UI es la libreria visual principal.                |
| 4     | Usar iconos de Material UI cuando aporten claridad.         |
| 5     | Usar `fetch` nativo para HTTP salvo necesidad real.         |
| 6     | Evitar estado global hasta que haya una necesidad clara.    |
| 7     | Evitar librerias de formularios en formularios simples.     |
| 8     | Evitar librerias de fechas si no hay fechas complejas.      |
| 9     | Cualquier libreria nueva debe justificar coste y beneficio. |
| 10    | No instalar librerias para resolver una funcion pequena.    |

| Libreria              | Estado                       |
| --------------------- | ---------------------------- |
| `react`               | Aprobada.                    |
| `react-dom`           | Aprobada.                    |
| `typescript`          | Aprobada.                    |
| `@mui/material`       | Aprobada.                    |
| `@emotion/react`      | Aprobada por MUI.            |
| `@emotion/styled`     | Aprobada por MUI.            |
| `@mui/icons-material` | Aprobada si se usan iconos.  |
| `vite`                | Aprobada como tooling.       |
| `eslint`              | Aprobada como tooling.       |
| `prettier`            | Aprobada si el curso la usa. |

## Herramientas de calidad

| Comando                | Proposito                                                                     |
| ---------------------- | ----------------------------------------------------------------------------- |
| `npm run lint`         | Revisar reglas de ESLint para React, TypeScript, Hooks e importaciones.       |
| `npm run lint:fix`     | Aplicar correcciones automaticas de ESLint cuando sean seguras.               |
| `npm run format`       | Formatear codigo fuente, configuracion raiz y esta guia tecnica con Prettier. |
| `npm run format:check` | Comprobar formato sin modificar archivos.                                     |

ESLint usa flat config en `eslint.config.js`. Prettier se configura en `.prettierrc.json` y `eslint-config-prettier` se mantiene al final de la configuracion de ESLint para evitar conflictos de reglas de formato.
