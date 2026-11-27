# Pendientes de la página de Nexora

Revisión del 2026-11-25. Lo que se hace se borra de acá (queda en git).

## Con el dominio (se compra en diciembre de 2026)

- Cambiar `site` en `astro.config.mjs` (hoy `https://nexora-development-web.pages.dev`) por el dominio, y redirigir `pages.dev` al dominio (regla de redirección en Cloudflare).
- Conectar el dominio al proyecto `nexora-development-web` de Cloudflare Pages.
- Correo del dominio y cambiar `email` en `src/data/empresa.ts` (hoy `nexoradevelopmentpy@gmail.com`).
- Cambiar `PAGINA_NEXORA` en `Govly-Frontend` (`CreditoNexora.tsx`), que apunta a `pages.dev`.
- Borrar el proyecto viejo `nexora-solutions-web` de Cloudflare.

## Mejoras chicas

- **Imágenes por tamaño** (`srcset`): en el celular baja ~185 KB de más (Lighthouse 98 igual).

- **Imagen para compartir** (`og:image`, 1200×630, con el logo y una captura de Govly) en `src/layouts/Base.astro`: hoy el link sale sin foto en WhatsApp y Facebook.

## Contenido

- Fotos del equipo (`public/equipo/`, cuadradas): hoy salen las iniciales.
- Captura del sistema de ventas (hoy no tiene imagen).
- Cuando Pilar firme: cita o logo de la Municipalidad como cliente, con su permiso.
