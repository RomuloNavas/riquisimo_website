// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-08-01',
  devtools: { enabled: true },

  // Global CSS: design tokens + base styles
  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'Riquisimo POS',
      htmlAttrs: { lang: 'es' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Riquisimo POS — el punto de venta para tu negocio.',
        },
      ],
    },
  },

  typescript: {
    strict: true,
    typeCheck: false, // enable in CI via `npm run typecheck`
  },
})
