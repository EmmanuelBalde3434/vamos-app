# ¿Vamos? · Versión 1.4

## Punto de partida

La versión 1.3 pasó los 40 casos existentes en Chrome antes de los cambios. Se revisaron el código, la navegación, el texto presente en el documento, la semántica y las dimensiones de las rutas. Las fotografías se revisaron como recursos independientes. La evaluación visual de las pantallas y las capturas comparativas corresponden al propietario.

| Hallazgo | Decisión | Cómo comprobarlo |
| --- | --- | --- |
| El explorador repetía referencias técnicas en cada tarjeta. | Se identifica cada perfil como ilustrativo y se explica el alcance de las valoraciones junto a los resultados. | Comparar los perfiles y la nota en `/explorar`. |
| El precio filtrado y la opción inicial de la reservación podían diferir. | Cada tarjeta muestra el servicio y conserva su duración al abrirlo. | Abrir a Nina desde `/explorar?categoria=videollamadas&min=200&ciudad=gdl`. La opción inicial cuesta $250 MXN por 60 minutos. |
| Las conversaciones se encontraban solo a través del perfil. | Se comparte el mismo hilo entre perfil y directorio, con búsqueda, fecha, bloqueo, reporte y privacidad. | Guardar un mensaje, buscar parte de su texto en `/mensajes` y volver al hilo. |
| Las solicitudes estaban repartidas entre perfiles. | Mis reservaciones reúne las solicitudes guardadas y canceladas. Se explica el alcance antes de guardar. | Cancelar desde el listado y revisar el horario en el perfil. |
| Después del registro faltaba una vista del perfil. | Mi cuenta reúne los ajustes y reutiliza los campos del registro. | En la modalidad de acompañante, cambiar una tarifa, revisar el ingreso estimado y consultar disponibilidad. |
| Los destinos principales quedaban dentro de menús en móvil. | La barra inferior ofrece acceso directo. Menú superior, filtros y conversación tienen funciones separadas. | Probar la navegación con teclado, con una sola mano y con el teclado del teléfono abierto. |

## Criterio de composición

Se tomaron como referencias conceptuales la comparación de opciones y condiciones de Airbnb, el lenguaje cercano de Bumble, el vínculo entre actividad y horario de ClassPass, la identidad fotográfica de Fever y la claridad del siguiente paso de Uber. Se mantuvieron el logotipo inclinado de ¿Vamos?, el favicon con signo de interrogación y las familias tipográficas locales. La portada presenta una actividad compartida, el explorador facilita comparar y el perfil da prioridad al plan y los acuerdos.

## Auditoría fotográfica

Se revisaron los 39 WebP preexistentes de `public/media`. Se conservan los originales y las generaciones anteriores para referencia.

- Se reemplazó la caminata de portada por una clase de baile. La interacción y el rango de edades complementan los retratos de los perfiles. La caminata anterior sigue en la imagen de Open Graph.
- Se conservaron las cuatro escenas de categoría y la foto del parque de la fase 1.2. Sus entornos distinguen una cita, una llamada, una fiesta, una caminata y la organización del tiempo.
- Los ocho retratos públicos de la fase 1.2 mantienen contexto de actividad y un encuadre más amplio que los primeros planos anteriores. La galería de Camila conserva la mesa de trabajo. Los perfiles restringidos no tienen retratos ocultos.
- Se dejó fuera de la interfaz el resto de las series anteriores por su encuadre más cerrado o por repetir los mismos ambientes. Todos los retratos de ejemplo representan adultos ficticios.

<details>
<summary>Encargo de la nueva portada a ImageGen</summary>

```text
Wide landscape 16:9 documentary lifestyle photograph for Mexican activities marketplace ¿Vamos?. No typography or graphics. A genuine, fleeting moment at an open-air neighborhood salsa class on a Sunday in Mexico City. Two fictional Mexican adults in the foreground midway through a casual dance, laughing together with genuine eye contact, a friendly woman around 49 with shoulder-length wavy dark hair threaded with some silver in a loose coral everyday cotton blouse and jeans on left and a man around 43 with short salt-and-pepper hair wearing a faded indigo chambray overshirt on right, pleasantly imperfect ordinary faces with natural wrinkles. Seen at waist height in three-quarter profile, medium framing from hips up with space above both heads, balanced central composition. They are dancing a simple open step with arms comfortably low, relaxed, not romantic or posed. Behind them a couple of other adult participants in different everyday clothing of varied ages, soft green park canopy, hints of bright Mexican plaza, dappled late afternoon light. The street photographer caught a real laugh, slight motion in fabric, textured skin and clothes, true-to-life warm airy daylight colors, crisp and fresh, 35mm camera. Avoid studio styling, commercial perfection, beauty retouching, stiff posing, artificial bokeh, tourist landmarks, costumes, lettering and watermark.
```

</details>

## Límites

Los mensajes y las solicitudes son locales. Los reportes no llegan a moderación. Los perfiles no se publican, los horarios son ilustrativos y no existen pagos ni acuerdos reales. La aceptación de edad y términos sigue siendo declarativa. El proyecto conserva la protección de rutas y las directivas de no indexación. No se encontró vinculación local a Vercel. No se hizo push ni despliegue.

[Resultados técnicos](QA_REPORT.md) · [Rutas para revisión visual](visual-review/README.md)
