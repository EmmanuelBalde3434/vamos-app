# Revisión visual

Espacio para las capturas comparativas del usuario. Puedes guardar las anteriores en `antes/` y las de la versión 1.4 en `despues/`.

| Pantalla | Ruta o acción |
| --- | --- |
| Inicio de sesión | `/iniciar-sesion`, con y sin datos de ejemplo |
| Selección de recorrido | `/registro` |
| Cliente | `/registro?tipo=cliente`. Confirmación simulada, perfil, preferencias opcionales, identidad y bienvenida |
| Acompañante | `/registro?tipo=acompanante`. Revisar tarifas de dos servicios, intervalos semanales, tres niveles de privacidad y edición del resumen |
| Recuperación | `/recuperar-contrasena`, `?enlace=expirado` y `?enlace=invalido` |
| Sesión | Menú «Mi cuenta» en navegación principal, cierre y reinicio |
| Portada móvil y escritorio | `/` después de confirmar el acceso |
| Confirmación de mayoría de edad | Abrir `/` o un perfil en una ventana privada |
| Explorador móvil y escritorio | `/explorar`. En móvil, abrir también «Filtros» |
| Tarifa por duración | `/explorar?q=Nina&min=200` |
| Perfil individual | `/perfil/valeria` |
| Fotografía protegida | `/perfil/ines` |
| Fotografía privada | `/perfil/mariana` |
| Conversación | Abrir «Abrir conversación» desde un perfil |
| Reservación | Seleccionar experiencia, duración, fecha y horario en un perfil |
| Mensajes | `/mensajes`, `/mensajes?perfil=mariana`. Revisar lista, búsqueda, hilo y bloqueo |
| Actividad | `/reservaciones`, `/reservaciones?vista=canceladas` y `/explorar?favoritos=1` |
| Mi cuenta | `/mi-cuenta`, con y sin sesión. Revisar las opciones de ambas modalidades |
| Documentos legales | `/legal/terminos`, `/legal/privacidad`, `/legal/normas-de-comunidad` |

La comprobación técnica se documenta en [QA_REPORT.md](../QA_REPORT.md).
