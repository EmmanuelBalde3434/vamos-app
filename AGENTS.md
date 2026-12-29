<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# ¿Vamos?

- Usa español de México, MXN, datos ficticios y textos que identifiquen cada simulación.
- Preserva las rutas públicas y los parámetros de filtros. Añade categorías en la configuración central.
- Separa las reglas en `src/domain`, los datos y el almacenamiento de demostración en `src/demo` y las interacciones compuestas en `src/features`.
- Conserva un solo ajuste para la comisión y separa los componentes de precios en la reservación.
- Las fotos de perfiles protegidos o privados requieren sustitutos. No agregues archivos restringidos al cliente. Los perfiles de ejemplo usan imágenes sintéticas de personas adultas.
- Conserva la confirmación antes del renderizado de rutas del marketplace. Mantén públicos los documentos legales y alinea la versión de los términos con la validación del servidor.
- Distingue la aceptación declarativa local de la verificación futura de edad e identidad. Conserva únicamente los tres campos de aceptación en la cookie de acceso.
- Mantén la app local, con indexación deshabilitada. Las operaciones reales, los servicios externos, las credenciales y los datos sensibles requieren una fase autorizada.
- Usa pnpm. Ejecuta `pnpm typecheck`, `pnpm lint`, `pnpm build` y `pnpm test` para verificar cambios. Consulta `docs/QA_REPORT.md` y `docs/DESIGN_SYSTEM.md`.
