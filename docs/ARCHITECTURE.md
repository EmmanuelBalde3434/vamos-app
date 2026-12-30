# Arquitectura

La aplicación usa Next.js App Router, React, TypeScript estricto, Tailwind CSS, Motion y Lucide. El layout y el contenido editorial se renderizan en servidor. Los componentes de cliente controlan interacciones como filtros, favoritos, diálogos, galería, conversación y reservación.

| Ruta de código | Responsabilidad |
| --- | --- |
| `src/app` | Rutas, metadatos, carga, páginas inexistentes y estilos |
| `src/proxy.ts` | Puerta de acceso declarativo para rutas del marketplace |
| `src/components` | Navegación, diálogos, búsqueda inicial, favoritos y fichas reutilizables |
| `src/features` | Flujos compuestos de exploración, conversación, galería y reservación |
| `src/domain` | Tipos, categorías, configuración, selección de planes, tiempo y precios |
| `src/demo` | Catálogo ficticio y adaptador de persistencia del navegador |
| `public/media` | Imágenes estáticas de optimización local |
| `tests` | Navegación, interacciones, accesibilidad automatizada y dimensiones de viewport |

## Reglas de la demostración

- El explorador conserva búsqueda, categoría, ciudad, modalidad, fecha, precios, intereses, orden y vista de favoritos en URL. Las coincidencias de categoría, modalidad, disponibilidad y precio se comprueban dentro de las mismas opciones de servicio.
- El importe usa centavos para la comisión y separa servicio, extras, total, comisión e ingreso. El flujo conserva el desglose con la solicitud y usa cero para extras. Agregar gastos reales necesitará un acuerdo previo entre ambas partes.
- La disponibilidad ilustrativa combina días de la semana, hora y duración. La hora se expresa en horario del Centro de México y el horizonte es de 60 días. El panel evita solapes con solicitudes activas del mismo perfil registradas en el navegador. El modelo productivo requerirá una validación transaccional del servidor.
- Los favoritos, mensajes, solicitudes, bloqueos y reportes viven en `localStorage`. El adaptador actualiza las vistas abiertas en la misma pestaña y escucha cambios de almacenamiento entre pestañas. La persistencia recae en el navegador y usa memoria si el almacenamiento se deniega. El estado local puede modificarse y no constituye control de acceso.
- Los perfiles restringidos contienen un arreglo vacío de fotografías. El estado «aceptada» demuestra la autorización sin entregar un archivo privado.
- El catálogo, la reserva y la valoración verificada se representan con modelos distintos. El tipo de valoración vincula una reservación, autor, destinatario, rol y criterios permitidos. Un servicio futuro deberá validar experiencia completada, participación, rango y unicidad por evaluador.
- Las respuestas incluyen directivas de no indexación, además de `robots.txt` y metadatos de página.

## Confirmación de acceso

`src/proxy.ts` comprueba la cookie antes de entregar las rutas de portada, explorador, perfiles, sistema de diseño, mensajes, reservaciones, cuenta, inicio de sesión, registro y recuperación. Una primera visita redirige a `/acceso` con una ruta interna de regreso. Los documentos `/legal/*` permanecen públicos. `POST /acceso/confirmar` valida las dos declaraciones y la versión que se mostró en el formulario. El servidor devuelve un 303 hacia la ruta interna conservada.

`src/domain/access.ts` centraliza la versión vigente, la forma del registro, el plazo y la validación del destino. La cookie es del propio sitio, `HttpOnly`, `SameSite=Lax` y usa `Secure` sobre HTTPS. Se conservan exclusivamente `adult`, `termsVersion` y `acceptedAt` durante 180 días. El cambio de `TERMS_VERSION` invalida las aceptaciones anteriores. Esta declaración tiene alcance de demostración y es independiente de una verificación real de edad e identidad.

`src/domain/legal.ts` contiene los tres borradores. La aceptación refiere a la versión de los términos. El aviso de privacidad se consulta por separado. Para la fase con cuentas, un servicio de aceptación podrá emitir un registro persistente vinculado a un identificador interno, la versión publicada y la fecha del servidor. Los consentimientos de otros fines deberán tener sus propios flujos cuando se definan.

Referencias consultadas al preparar los borradores. [Código Civil Federal, artículo 646](https://www.diputados.gob.mx/LeyesBiblio/pdf/CCF.pdf), [Ley Federal de Protección de Datos Personales en Posesión de los Particulares](https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf).

## Áreas personales de la versión 1.4

- La dirección del perfil admite `servicio`, `duracion` y `desde`. Los datos de precio se obtienen de las opciones del perfil. El enlace de regreso se limita al explorador. No se acepta un importe de la URL.
- `src/features/conversation.tsx` comparte la conversación entre el diálogo de perfil y `/mensajes?perfil=…`. Las entradas incluyen la última actividad y los mensajes nuevos llevan fecha ISO. Los anteriores, sin fecha, se conservan. La hora se muestra en el horario del Centro de México.
- `src/features/reservations.tsx` filtra las solicitudes locales. Tanto la página como el perfil cancelan mediante `cancelBooking`. No existe entrega de solicitudes a terceros.
- `src/features/personal-area.tsx` reutiliza los campos y las reglas de incorporación. El perfil de trabajo vive en memoria, sin correo ni contraseña. Al recargar se recupera un ejemplo y la modalidad de la pestaña. Un cambio de modalidad o cierre descarta las ediciones. El almacenamiento persistente del catálogo sigue siendo compartido en el navegador.

## Cuentas de demostración

- La puerta de edad permite continuar a las tres rutas de cuenta. Tras el inicio de sesión o registro, `marketDestination` solo admite destinos internos del marketplace. El parámetro `continuar` conserva los filtros, el panel de conversación o el ancla de reservación.
- `src/demo/account.ts` ofrece dos ejemplos. `sessionStorage` guarda en `vamos:recorrido` únicamente `cliente` o `acompanante`. La modalidad sirve para presentar la interfaz y se puede modificar localmente. Nunca acredita identidad, edad ni permisos. El cierre y el reinicio eliminan ese valor y conservan la aceptación y las interacciones previas del catálogo.
- `src/domain/onboarding.ts` define etapas, borrador, opciones, validaciones y franjas de disponibilidad. Se configura un servicio por categoría y un intervalo por día. Los ingresos y comisiones se calculan con `quote` y `business.commissionRate`.
- `src/features/account` agrupa los formularios y recorridos. El registro conserva las respuestas en memoria mientras se cambia de paso. El historial lleva solo la modalidad, el paso y la ruta de regreso. El recorrido de cliente ofrece una búsqueda opcional por ciudad y categoría en la bienvenida. Los cinco bloques para acompañantes agrupan las validaciones de perfil, servicios, tarifas y disponibilidad en `src/domain/onboarding.ts`.
- Solo al elegir «Guardar y salir», `src/demo/host-draft.ts` conserva en `localStorage` un borrador de acompañante y el paso en curso. Reconstruye los campos al retomar y usa el correo ficticio de Sol. No persiste credenciales, imágenes ni documentos. El borrador se elimina al descartarlo o al concluir el recorrido retomado. No autoriza ninguna operación.
- Los campos de contraseña se leen desde el formulario, carecen de nombre de envío y se vacían al validar el paso. El registro y el restablecimiento no generan credenciales. Las cuentas de ejemplo conservan su valor de prueba. No se llama a Google, no se solicitan permisos del dispositivo y no se envía correo.
- Antes de una integración real habrá que sustituir el adaptador de demostración. El servidor deberá autorizar cada operación, vincular las aceptaciones a la cuenta y gestionar sesiones, confirmación de correo, caducidad de enlaces, verificación y publicación. El registro local no habilita fotos restringidas ni operaciones reales.

## Integración futura

PostgreSQL puede alojar identidades internas, roles, categorías, servicios y opciones de duración, disponibilidad, reservaciones y valoraciones verificadas. Las reservas y su historial de cambios requieren transacciones y control de acceso del servidor. Supabase u otro backend puede proveer autenticación, sesiones y eventos en tiempo real. Conviene diseñar interfaces de repositorio a medida que exista una integración concreta.

La mensajería productiva requiere participantes autorizados, retención definida, bloqueos y cola de reportes. Las fotos requieren almacenamiento privado, validación de permisos y enlaces temporales. El servidor debe validar también la revocación y registrar los cambios. Cuentas, fotos, consentimientos, incidentes, notificaciones y auditoría deberán tener políticas de acceso y eliminación. Los pagos, videollamadas y verificación de identidad tendrán adaptadores separados cuando se elijan proveedores. La fase actual usa datos ficticios y no requiere credenciales.
