// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss'],

  // Tailwind
  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css',
    configPath: '~/tailwind.config.ts',
    viewer: false
  },

  // Stripe + public site info
 runtimeConfig: {
  stripeSecretKey: process.env.STRIPE_SECRET_KEY,      // server-only
  public: { stripePublicKey: process.env.STRIPE_PUBLIC_KEY } // client
},

  // Head defaults
  app: {
    head: {
      titleTemplate: '%s · GLOBAL BAZAR',
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Shop jackets, LCD screens, women’s t-shirts and jewelry at GLOBAL BAZAR. Fast delivery, secure checkout, easy returns.'
        },
        { name: 'theme-color', content: '#ffffff' }
      ],
      link: [{ rel: 'icon', type: 'image/png', href: '/favicon.png' }]
    }
  },

  // Helpful caching / CORS
  routeRules: {
    '/api/**': { cors: true },
    '/images/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/assets/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } }
  },

  // Make sure media like .mp4 can be imported if you keep them in /assets
  vite: {
    assetsInclude: ['**/*.mp4', '**/*.webm']
  },

  // Better debugging in Node; quiet on client
  sourcemap: { server: true, client: false },

  // Small perf wins for static assets
  nitro: {
    compressPublicAssets: true
  },

  devtools: { enabled: true }
})
