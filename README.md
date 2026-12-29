# ¿Vamos? · Versión 1.3

Tú eliges el plan, nosotros conectamos.

Marketplace mexicano de compañía adulta para planes presenciales y virtuales. La demostración usa 12 perfiles ficticios y precios ilustrativos en MXN.

## Ejecutar

Requiere Node.js 22.14 o posterior. Instala con el lockfile de pnpm y arranca el servidor.

```bash
pnpm install --frozen-lockfile
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). Si tu servidor de este proyecto ya está abierto, recarga esa pestaña.

| Ruta | Contenido |
| --- | --- |
| `/` | Portada, buscador, categorías, perfiles destacados, seguridad y preguntas frecuentes |
| `/acceso` | Confirmación de edad y aceptación de la versión vigente de los términos |
| `/iniciar-sesion` | Selección de cuentas ficticias e inicio de sesión local |
| `/registro` | Registro para encontrar u ofrecer compañía |
| `/recuperar-contrasena` | Recuperación de prueba, enlace expirado y restablecimiento |
| `/explorar` | Búsqueda, filtros compartibles, ordenamiento y favoritos |
| `/perfil/valeria` | Perfil, conversación y reservación local |
| `/perfil/mariana` | Fotos privadas y solicitud de acceso simulada |
| `/legal/terminos` | Términos y condiciones de la demostración |
| `/legal/privacidad` | Aviso de privacidad preliminar |
| `/legal/normas-de-comunidad` | Normas de comunidad preliminares |
| `/sistema` | Referencia de diseño en desarrollo |

La primera visita requiere declarar que tienes 18 años o más y aceptar los términos vigentes. La confirmación se guarda en una cookie del sitio durante 180 días. Para revisar esa primera visita puedes usar una ventana privada. Los documentos legales están disponibles antes de aceptar y quedan pendientes de revisión jurídica.

Favoritos, conversaciones y solicitudes siguen siendo simulaciones que se guardan con la clave `vamos:demo:v1` en el navegador. Usa datos ficticios. Los horarios son del Centro de México.

## Probar las cuentas de demostración

- En [Iniciar sesión](http://localhost:3000/iniciar-sesion), elige «Cliente demo» o «Acompañante demo» para rellenar el formulario. Pulsa «Iniciar sesión». El menú de la cuenta permite cerrar sesión o reiniciar el recorrido y cambiar de modalidad.
- En [Registro](http://localhost:3000/registro), elige una modalidad y pulsa «Usar datos de ejemplo». El recorrido de cliente tiene seis pasos. El de acompañante tiene ocho y termina con una revisión editable.
- En [Recuperar contraseña](http://localhost:3000/recuperar-contrasena), prueba con `cliente@vamos.test`. Puedes abrir el enlace de ejemplo o simular su expiración.

La sesión conserva únicamente la modalidad en la pestaña. El borrador de registro se descarta al salir o recargar. La recuperación no modifica las cuentas de ejemplo. Las interacciones del catálogo se comparten en el navegador. No se crean credenciales, no se envían mensajes y no se verifica la identidad. Usa solo datos de prueba.

## Verificar

```bash
pnpm typecheck
pnpm lint
pnpm build
pnpm exec playwright install chromium
pnpm test
```

Por defecto, Playwright inicia un servidor de pruebas en el puerto 3173. Si ya tienes abierto el servidor de desarrollo de este proyecto, puedes apuntar la suite a ese servidor con `VAMOS_TEST_URL=http://localhost:3000`. El [informe de QA](docs/QA_REPORT.md) incluye la ejecución sobre producción.

## Documentación

- [Visión de producto](docs/PRODUCT_VISION.md)
- [Sistema de diseño e inventario fotográfico](docs/DESIGN_SYSTEM.md)
- [Arquitectura](docs/ARCHITECTURE.md)
- [Hoja de ruta](docs/ROADMAP.md)
- [Informe de QA](docs/QA_REPORT.md)
- [Rutas para la revisión visual](docs/visual-review/README.md)
