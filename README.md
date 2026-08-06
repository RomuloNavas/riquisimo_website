# Riquisimo POS — Website

Landing page para Riquisimo POS. Construida sobre el starter **Vitesse for Nuxt 4**
(Nuxt 4 + TypeScript + UnoCSS + PWA), con el efecto de **cards apiladas al hacer
scroll** (estilo neiry.ru) usando **GSAP ScrollTrigger**.

> Estado actual: scaffold con la animación y las cards. El contenido es
> **placeholder** — se reemplaza después.

## Requisitos

- Node 20+ (ver `.nvmrc`)
- pnpm (definido en `packageManager`)

## Comandos

```bash
pnpm install     # instala dependencias
pnpm dev         # servidor de desarrollo → http://localhost:3000
pnpm build       # build de producción
pnpm preview     # previsualiza el build
pnpm lint        # eslint
pnpm typecheck   # chequeo de tipos
```

## Estructura del landing (lo añadido para Riquisimo)

El proyecto usa `srcDir: app/` (convención de Nuxt 4). Lo relacionado al landing:

```
app/
├─ assets/css/main.css              # design tokens + estilos base
├─ components/
│  ├─ sections/StackSection.vue     # sección apilable (sticky + tema)
│  └─ ui/FeatureCard.vue            # card reutilizable
├─ composables/
│  └─ useStackedCards.ts            # lógica GSAP ScrollTrigger del apilado
├─ plugins/
│  └─ gsap.client.ts                # registra GSAP + ScrollTrigger
├─ pages/index.vue                  # hero + secciones apiladas + footer
├─ types/section.ts                 # tipos de dominio
└─ utils/placeholderSections.ts     # datos placeholder
```

El resto (`app/components/Logos.vue`, `Counter.vue`, etc., layouts, `server/`,
`uno.config.ts`, config PWA) proviene del starter Vitesse y se puede ir limpiando
según haga falta.

## Cómo funciona la animación

Cada `StackSection` es `position: sticky; top: 0`, así se fija arriba mientras la
siguiente sube y la tapa (las esquinas redondeadas superiores dan el efecto de
"cards apiladas"). `useStackedCards` añade profundidad con GSAP: la sección que se
va tapando se reduce de escala y se oscurece con un overlay, como si pasara *detrás*.

Respeta `prefers-reduced-motion`: si el usuario lo activa, la animación se omite.

## Próximos pasos

1. Reemplazar `app/utils/placeholderSections.ts` con contenido real.
2. Definir identidad de marca en los tokens de `app/assets/css/main.css` (`--brand`).
3. Añadir hero real, imágenes y CTA; limpiar los componentes demo del starter.
