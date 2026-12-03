# Página de Nexora Development

Sitio de la empresa: proyectos, servicios, equipo y contacto. Astro + Tailwind v4, sale como HTML estático.

- `npm run dev` → http://localhost:4321
- `npm run build` → carpeta `dist` (se sube tal cual a Cloudflare Pages o al servidor).

## Qué editar

- Proyectos: `src/data/proyectos.ts` (el primero sale destacado; imágenes en `public/proyectos/`).
- Contacto y equipo: `src/data/empresa.ts`. El correo es el Gmail de Cristhian (provisorio, hasta el correo del dominio). **El WhatsApp (`+595 981 000 000`) es de ejemplo y ya está publicado: reemplazarlo por el real.** Con `whatsapp` vacío, la página no muestra el botón.
- Textos de servicios y de "Cómo trabajamos": arriba de `src/pages/index.astro`.
- Colores y tipografías: `src/styles/global.css` (los de la marca, ver `../Nexora Development - marca/LEEME.md`).
- Diseño de las páginas legales (índice, banda de título): `src/layouts/Legal.astro`. Números de Govly, preguntas frecuentes y cinta de tecnologías: arriba de `src/pages/index.astro` (solo datos reales).
- Política de privacidad: `src/pages/privacidad.astro` (`/privacidad`, la web y quienes nos escriben) y de Govly: `src/pages/privacidad/govly.astro` (`/privacidad/govly`; es la URL que Meta pide para la app de WhatsApp). Al cambiarla, actualizar la fecha.

## Pendientes (para el lunes 2026-11-30)

Para atraer clientes, en orden de impacto. Modo oscuro: descartado por ahora (la página ya alterna secciones oscuras); si se retoma, solo con `prefers-color-scheme`, sin botón.

1. **Prueba social**: frase de Pilar (intendente o encargado) y escudo en "Confían en nosotros", con su permiso; más adelante, números reales de uso.
2. **Dominio y correo propios** (`nexoradev.com.py` recomendado, `contacto@…`); cambiar canonical, sitemap y `PAGINA_NEXORA` del frontend de Govly.
3. **Fotos reales del equipo** en vez de las iniciales.
4. **Video de 60 s de Govly** (el ciudadano paga, el funcionario lo ve en caja).
5. **Página propia de Govly** en `govly.com.py` para municipios: qué resuelve, seguridad, "pedí presupuesto".

Los puntos 1, 2 y 3 dependen de Cristhian (permiso de Pilar, dominio, fotos).
