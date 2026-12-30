# Informe de QA · Versión 1.4

## Resultado final

| Verificación | Resultado |
| --- | --- |
| `pnpm lint` | Exitosa |
| `pnpm typecheck` | Exitosa |
| `pnpm build` | Exitoso |
| Playwright sobre el build de producción en Chrome | 51 casos aprobados entre la ejecución general y la repetición de acceso |
| Auditorías de accesibilidad con axe | Doce pantallas sin infracciones detectadas por la suite |

Para reproducir la suite sobre el build con Chrome instalado, ejecuta estos comandos en PowerShell.

```powershell
pnpm build
$env:VAMOS_TEST_PRODUCTION = '1'
$env:VAMOS_TEST_CHANNEL = 'chrome'
pnpm test
```

## Ejecución final

La última ejecución general terminó con 50 de 51 pruebas aprobadas en 2.1 minutos. Una espera de cinco segundos venció durante el regreso desde el acceso +18, aunque el navegador registró el destino esperado. Se cambió únicamente la prueba para comparar la URL completa con los filtros y esperar hasta 15 segundos. Se repitió el archivo de acceso contra el mismo build. Los 10 casos pasaron en 35.8 segundos. Se volvieron a ejecutar TypeScript y ESLint sin errores. No se repitieron los otros 41 casos después de ese ajuste de prueba.

## Comprobaciones de la versión 1.4

Antes de editar se ejecutaron los 40 casos existentes en Chrome contra el servidor de desarrollo. Los 40 pasaron. Se conservaron los casos y se actualizaron las etiquetas de los controles que cambiaron de nombre. Se agregaron once casos para las nuevas rutas, accesibilidad, navegación y acciones compartidas.

- Se comprobó la protección previa de Mensajes, Mi cuenta y Mis reservaciones. La prueba de edad sigue exigiendo ambas casillas y la versión vigente.
- El explorador permite quitar filtros y conserva la tarifa al abrir un perfil. Un intervalo de precios invertido se corrige dentro del panel móvil sin alterar la búsqueda anterior.
- Se verificaron la búsqueda de mensajes por nombre y texto, las marcas de tiempo, el historial después de recargar, los estados de acceso a fotografías y el bloqueo.
- Se comprobó que la cancelación desde Mis reservaciones se refleja en el perfil. Las solicitudes no se envían a otras personas.
- Se verificaron cambios de tarifas y privacidad de un perfil de acompañante, su conservación durante la visita y el regreso a los datos ficticios al recargar.
- Se midió el ancho del documento en ocho rutas o estados de pantalla entre 320 y 1440 px. Los casos permanentes cubren 360, 768 y 1440 px para las áreas nuevas.
- La primera auditoría detectó que el nombre accesible de los enlaces de tarifas omitía el importe visible. Se incluyeron el servicio, los minutos y el precio. La segunda auditoría pasó. También se corrigió una espera de navegación antes de recargar Mensajes y se identificaron los selectores de servicio y duración por su función y nombre accesible. Se comprueban por separado la tarifa de la lista y el total de la reservación.

Se volvieron a abrir la portada, el explorador, el perfil de Valeria, Mensajes con Mariana, Mis reservaciones, Mi cuenta y el registro de acompañante en desarrollo. Respondieron con HTTP 200 después del acceso y no se registraron errores de consola o de página durante la verificación.

## Comprobaciones de la versión 1.3

Se conservaron los 27 casos de la versión anterior y se añadieron 13. La prueba de teclado que antes abría el aviso de cuentas futuras ahora sigue el enlace de registro y comprueba el foco del primer paso. La suite usó un servidor temporal de producción en el puerto 3173. Las tres rutas nuevas también respondieron con HTTP 200 tras la aceptación en el servidor de desarrollo.

- Se comprobó la redirección de las rutas de cuenta al acceso +18 y el retorno al registro de acompañante sin repetir la aceptación.
- En desarrollo y producción se comprobó que al avanzar y volver en ambos registros se conserva el nombre público y hay un solo título con foco. La prueba también detecta el aviso de React sobre claves duplicadas.
- Se probaron ambas cuentas de demostración, mensajes de error, visibilidad de contraseña, retorno a favoritos y conversación, destino de reservación, cierre, reinicio y rechazo de destinos externos.
- El recorrido de cliente incluye retroceso, omisión de preferencias y búsqueda inicial con una ciudad y categoría elegidas.
- El recorrido de acompañante incluyó dos categorías, dos modalidades, una tarifa con centavos, cálculo de comisión e ingreso con la regla compartida, rechazo de horarios incompatibles, las tres opciones de privacidad y edición de tarifas antes de finalizar.
- La recuperación cubre enlaces inválidos y expirados, solicitud de otro enlace, validación de longitud y confirmación final. Se comprobó que los valores de contraseña empleados en las pruebas no aparecieran en la URL, almacenamiento local, almacenamiento de sesión o cookies.
- En anchos de 360 y 390 px se midió el desbordamiento horizontal en etapas de registro, disponibilidad, privacidad, resumen, recuperación e inicio de sesión.

## Comprobaciones conservadas

- En 1366 × 768, el documento de acceso cabe sin desplazamiento vertical. El panel mide entre 440 y 480 px y no incluye fotos.
- En 1440 × 900, al menos el 25 % de la primera imagen de categoría aparece en la pantalla inicial. En el explorador se cuentan cuatro tarjetas en la primera fila.
- Con videollamadas, modalidad virtual, Guadalajara, Arte y un rango de $200 a $260, la tarjeta de Nina muestra $250 MXN por 60 minutos. Al bajar el máximo a $230 se activa el estado sin resultados.

## Cobertura

- Portada, explorador, filtros compartibles, historial, ordenamiento, favoritos y estados vacíos.
- Perfil, galería, valoraciones, conversación, bloqueo, reportes y privacidad de fotos.
- Duración, precios, comisión ilustrativa, selección de fecha, solicitudes, control de solapes y cancelación.
- Confirmación antes de entregar las rutas protegidas. Casillas inicialmente desmarcadas e independientes, validación del servidor, acceso directo, retorno al destino con sus filtros, persistencia y renovación por versión.
- Los tres documentos legales disponibles antes de aceptar. Salida de la pantalla de acceso sin guardar una aceptación.
- Teclado, foco de diálogos y doce auditorías con axe en portada, catálogo, perfil, acceso, aviso de privacidad, selección de modalidad, creación de cuenta, inicio de sesión, recuperación, Mi cuenta, Mensajes y Mis reservaciones.
- Ausencia de desbordamiento en las tres rutas del marketplace a 360 × 800, 390 × 844, 768 × 1024, 1024 × 768, 1440 × 900 y 1920 × 1080, más comprobaciones de acceso y legales a 360 px.

## Límites

Las comprobaciones corresponden a una demostración local en Chrome. No acreditan autenticación, protección de recursos reales, entrega de correos, revisión de identidad ni cumplimiento de requisitos de producción. La accesibilidad manual sigue pendiente.

## Revisión visual

El usuario se encargará de la inspección visual y las capturas comparativas. [Rutas y carpeta de referencia](visual-review/README.md). Las comprobaciones responsive de la suite se limitan a comportamiento, dimensiones, accesibilidad automatizada y desbordamientos.
