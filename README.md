# Riquisimo POS — Website

Landing page para Riquisimo POS. Nuxt 3 + TypeScript, con efecto de **cards apiladas al hacer scroll** (estilo neiry.ru) usando **GSAP ScrollTrigger**.

> Estado actual: scaffold con la animación y las cards. El contenido es **placeholder** — se reemplaza después.

## Requisitos

- Node 20+ (ver `.nvmrc`)

## Comandos

```bash
npm install      # instala dependencias
npm run dev      # servidor de desarrollo → http://localhost:3000
npm run build    # build de producción
npm run preview  # previsualiza el build
npm run typecheck
```

## Estructura

```
riquisimo-website/
├─ app.vue                     # raíz de la app
├─ nuxt.config.ts              # config global (CSS, head, TS)
├─ assets/css/main.css         # design tokens + estilos base
├─ components/
│  ├─ sections/StackSection.vue  # sección apilable (sticky + tema)
│  └─ ui/FeatureCard.vue         # card reutilizable
├─ composables/
│  └─ useStackedCards.ts       # lógica GSAP ScrollTrigger del apilado
├─ plugins/
│  └─ gsap.client.ts           # registra GSAP + ScrollTrigger
├─ pages/
│  └─ index.vue                # hero + secciones + footer
├─ types/section.ts            # tipos de dominio
└─ utils/placeholderSections.ts # datos placeholder
```

## Cómo funciona la animación

Cada `StackSection` es `position: sticky; top: 0`, así se fija arriba mientras la
siguiente sube y la tapa (las esquinas redondeadas superiores dan el efecto de
"cards apiladas"). `useStackedCards` añade profundidad con GSAP: la sección que se
va tapando se reduce de escala y se oscurece con un overlay, como si pasara *detrás*.

Respeta `prefers-reduced-motion`: si el usuario lo activa, la animación se omite.

## Próximos pasos

1. Reemplazar `utils/placeholderSections.ts` con contenido real.
2. Definir identidad de marca en los tokens de `assets/css/main.css` (`--brand`).
3. Añadir hero real, imágenes y CTA.
# riquisimo_website
