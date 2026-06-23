# Alcance funcional del MVP: Gestor de Tareas Inteligente con modelo ICE

## 1. Objetivo del MVP

Crear una aplicacion web simple en React que permita gestionar tareas y priorizarlas usando el modelo ICE:

- **Impacto**: cuanto valor aporta completar la tarea.
- **Confianza**: que nivel de seguridad hay sobre ese impacto.
- **Esfuerzo**: cuanto coste o dificultad implica realizarla.

El MVP debe permitir que el usuario escriba una descripcion de una tarea y que una API de IA gratuita proponga automaticamente los valores de Impacto, Confianza y Esfuerzo. La aplicacion calculara la puntuacion ICE y ordenara las tareas por prioridad.

Este proyecto esta pensado para un curso de React, por lo que el desarrollo debe mantenerse simple, sin backend y centrado en una experiencia funcional clara.

## 2. Formula ICE

La puntuacion ICE se calculara con la siguiente formula:

```text
ICE = (Impacto * Confianza) / Esfuerzo
```

Los valores se manejaran en una escala de 1 a 10:

- **Impacto**: 1 significa poco valor, 10 significa mucho valor.
- **Confianza**: 1 significa baja seguridad, 10 significa alta seguridad.
- **Esfuerzo**: 1 significa muy facil, 10 significa muy dificil.

La puntuacion ICE puede mostrarse con uno o dos decimales.

## 3. Alcance funcional incluido

### 3.1. Gestion basica de tareas

El usuario podra:

- Crear una nueva tarea.
- Escribir un titulo obligatorio.
- Escribir una descripcion opcional.
- Marcar una tarea como completada o pendiente.
- Eliminar una tarea.
- Ver la lista de tareas creadas durante la sesion actual.

Cada tarea tendra como minimo:

- `id`
- `title`
- `description`
- `impact`
- `confidence`
- `effort`
- `iceScore`
- `completed`
- `createdAt`

### 3.2. Calculo manual de ICE

El usuario podra introducir o modificar manualmente:

- Impacto.
- Confianza.
- Esfuerzo.

La aplicacion recalculara automaticamente el ICE cuando cambie alguno de estos valores.

### 3.3. Calculo inteligente con IA

La aplicacion incluira un boton para generar una estimacion ICE a partir de la descripcion de la tarea.

Flujo esperado:

1. El usuario escribe titulo y descripcion.
2. El usuario pulsa un boton tipo "Estimar ICE con IA".
3. La aplicacion envia la descripcion a una API de IA gratuita.
4. La IA devuelve valores numericos para Impacto, Confianza y Esfuerzo.
5. La aplicacion rellena esos valores en el formulario.
6. La aplicacion calcula el ICE.
7. El usuario puede aceptar o ajustar manualmente los valores antes de guardar.

### 3.4. Ordenacion por prioridad

La lista de tareas se mostrara ordenada por puntuacion ICE de mayor a menor.

Las tareas completadas podran aparecer visualmente diferenciadas, por ejemplo con texto tachado, menor opacidad o una etiqueta de estado.

### 3.5. Estados visuales basicos

La interfaz debera contemplar:

- Estado inicial sin tareas.
- Estado de carga mientras se consulta la IA.
- Estado de error si la API falla.
- Estado de tarea completada.
- Estado de formulario con validacion basica.

## 4. Alcance excluido

El MVP no incluye:

- Backend.
- Autenticacion.
- Persistencia real en base de datos.
- Paginacion.
- Multiusuario.
- Tags o etiquetas.
- Roles o permisos.
- Subtareas.
- Adjuntos.
- Fechas limite avanzadas.
- Notificaciones.
- Sincronizacion entre dispositivos.
- Historial de cambios.

Como no hay persistencia real, las tareas solo deben mantenerse durante la sesion actual. Opcionalmente, para una mejora didactica, se podria usar almacenamiento local, pero no forma parte del alcance obligatorio.

## 5. API de IA propuesta

Para un curso de React sin backend, la opcion mas simple es usar **Gemini API** desde Google AI Studio, ya que ofrece un plan gratuito para comenzar y puede utilizarse en un prototipo educativo sin servidor propio.

Documentacion de referencia:

- Gemini API Pricing: https://ai.google.dev/gemini-api/docs/pricing
- Gemini API Quickstart: https://ai.google.dev/gemini-api/docs/quickstart

### Advertencia importante

En una aplicacion real no deberia exponerse una API key en el navegador. Como este MVP no tiene backend, se acepta esta solucion solo con fines educativos.

Para reducir riesgos en el curso:

- La API key no debe subirse a GitHub.
- La clave se puede introducir manualmente en un campo de configuracion durante la sesion.
- La clave puede guardarse solo en memoria, no en persistencia.
- Se debe explicar que en produccion la llamada a la IA deberia pasar por un backend.

### Alternativa didactica

Si no se quiere depender de una API externa durante la clase, se puede incluir un "modo demo" que simule la respuesta de IA con reglas simples. Por ejemplo:

- Si la descripcion contiene palabras como "urgente", "cliente" o "ingresos", aumentar Impacto.
- Si la descripcion es clara y concreta, aumentar Confianza.
- Si contiene palabras como "investigar", "migrar" o "redisenar", aumentar Esfuerzo.

Este modo demo no reemplaza el requisito de IA, pero permite continuar el ejercicio si la API falla o se agota el limite gratuito.

## 6. Prompt sugerido para la IA

El prompt debe pedir una respuesta en JSON para que el resultado sea estructurado y verificable.

Ejemplo:

```text
Analiza la siguiente tarea y estima los valores ICE.

Tarea:
Titulo: {title}
Descripcion: {description}

Devuelve solo JSON valido con esta estructura:
{
  "impact": numero del 1 al 10,
  "confidence": numero del 1 al 10,
  "effort": numero del 1 al 10,
  "reason": "explicacion breve"
}

Reglas:
- Impacto mide el valor potencial.
- Confianza mide la seguridad de que ese valor se consiga.
- Esfuerzo mide la dificultad o coste.
- Usa solo numeros enteros entre 1 y 10.
```

La propiedad `reason` puede mostrarse como ayuda opcional, pero no es obligatoria para guardar la tarea.

## 7. Pantalla principal

Una unica pantalla sera suficiente para el MVP.

Debe contener:

- Cabecera con nombre de la aplicacion.
- Formulario de nueva tarea.
- Lista de tareas priorizadas.
- Mensaje de estado vacio si no hay tareas.

## 8. Reglas de validacion

El formulario debera validar:

- El titulo es obligatorio.
- Impacto, Confianza y Esfuerzo deben estar entre 1 y 10.
- Esfuerzo no puede ser 0.
- No se puede guardar una tarea si falta algun valor ICE.

Si la IA devuelve valores fuera de rango, la aplicacion debera normalizarlos o mostrar error.

## 9. Criterios de aceptacion

El MVP se considera completado cuando:

- El usuario puede crear tareas desde un formulario.
- El usuario puede calcular Impacto, Confianza y Esfuerzo usando una descripcion y una API de IA gratuita.
- El usuario puede editar manualmente los valores ICE antes de guardar.
- La aplicacion calcula correctamente la puntuacion ICE.
- Las tareas se muestran ordenadas de mayor a menor ICE.
- El usuario puede marcar tareas como completadas.
- El usuario puede eliminar tareas.
- La aplicacion funciona sin backend.
- La aplicacion mantiene las tareas durante la sesion actual.
- La aplicacion muestra estados de carga y error para la llamada a IA.

## 10. Fuera de alcance para evitar complejidad

Para mantener el proyecto adecuado para un curso introductorio o intermedio de React, se recomienda no incluir:

- Routing con varias paginas.
- Gestion global avanzada con Redux, Zustand u otras librerias.
- Base de datos.
- Servidor propio.
- Login.
- Filtros complejos.
- Drag and drop.
- Testing end-to-end.
- Integraciones con calendarios.

## 11. Posibles mejoras futuras

Estas mejoras pueden plantearse despues del MVP:

- Guardar tareas en `localStorage`.
- Filtros por estado: todas, pendientes, completadas.
- Edicion de tareas ya creadas.
- Explicacion visible de por que la IA asigno esos valores.
- Selector de modelo de IA.
- Exportacion a JSON.
- Backend sencillo para ocultar la API key.
- Persistencia en una base de datos.

## 12. Resumen del MVP

El MVP sera una aplicacion React de una sola pantalla que permite crear tareas, estimar su prioridad con el modelo ICE y apoyarse en una API de IA gratuita para sugerir los valores de Impacto, Confianza y Esfuerzo a partir de una descripcion.

La prioridad del desarrollo es que sea claro, didactico y facil de implementar en clase, evitando funcionalidades que distraigan del aprendizaje principal de React.
