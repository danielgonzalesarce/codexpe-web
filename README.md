# CodexPe

Sitio web corporativo de [CodexPe](https://github.com/danielgonzalesarce/codexpe-web), agencia de software en Lima, Perú. Next.js (App Router), TypeScript y Tailwind CSS. Listo para desplegar en Vercel.

## Comandos

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run start
npm run lint
```

## Editar contenido

Todo el contenido editable vive en `data/`:

| Archivo | Qué controla |
| --- | --- |
| `data/site.ts` | Nombre, WhatsApp, fundador, redes, calendario, correo |
| `data/services.ts` | Servicios y páginas `/servicios/[slug]` |
| `data/projects.ts` | Proyectos y casos `/proyectos/[slug]` |
| `data/plans.ts` | Planes y precios (`priceFrom: null` → “Cotiza tu proyecto”) |
| `data/process.ts` | Pasos del proceso |
| `data/faq.ts` | FAQ y testimonios (si el array de testimonios está vacío, la sección no se muestra) |

### Completar `data/site.ts`

Busca los comentarios `TODO(Daniel)` y rellena: `email`, redes, `calendarUrl`, `foundedYear`, `responseTime`. El nombre de la marca está centralizado en `site.name`.

### Agregar capturas de proyectos

1. Guarda la imagen en `public/images/proyectos/mi-proyecto.webp`
2. En `data/projects.ts`, pon `image: "/images/proyectos/mi-proyecto.webp"`
3. Si aún no hay imagen, el sitio usa `ImagePlaceholder` automáticamente

Foto del equipo: `public/images/equipo/`.

Open Graph: agrega `public/og-image.png` (1200×630).

## Formulario y leads

La única Server Action está en `app/contacto/actions.ts`.

1. Crea un proyecto en Supabase
2. Ejecuta `supabase/schema.sql` en el SQL Editor
3. Copia las variables de `.env.example` a `.env.local`

Si faltan variables de Supabase o Resend, el formulario **no se rompe**: muestra éxito parcial y ofrece enviar por WhatsApp.

> Antes de producción: agrega rate limiting al formulario (por IP o similar).

## Variables de entorno

Ver `.env.example`:

- `NEXT_PUBLIC_SITE_URL` — URL canónica (metadata, sitemap, JSON-LD)
- `NEXT_PUBLIC_GA_ID` — GA4 (opcional)
- `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` — solo servidor
- `RESEND_API_KEY` / `LEADS_TO_EMAIL` / `LEADS_FROM_EMAIL` — aviso por correo (opcional)

## Desplegar en Vercel

1. Sube el repo a GitHub
2. Importa el proyecto en [Vercel](https://vercel.com)
3. Configura las variables de entorno
4. Define `NEXT_PUBLIC_SITE_URL` con tu dominio (ej. `https://codexpe.pe`)
5. Conecta el dominio propio en Project → Settings → Domains

## Estructura clave

- `app/` — rutas y layout
- `components/` — UI, home, servicios, proyectos, contacto
- `lib/` — WhatsApp, validación Zod, schema.org, analytics
- `supabase/schema.sql` — tabla `leads` con RLS sin políticas públicas
