// nuxt.config.ts
import { defineNuxtConfig } from 'nuxt/config'   // <-- fixes VS Code TS error

export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss'],

  // Tailwind
  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css',
    // USE THE ONE YOU ACTUALLY HAVE:
    // configPath: '~/tailwind.config.ts',
    configPath: '~/tailwind.config.cjs',
    viewer: false
  },

  // Stripe + public site info
  runtimeConfig: {
    stripeSecretKey: process.env.STRIPE_SECRET_KEY,
    public: {
      stripePublicKey: process.env.STRIPE_PUBLIC_KEY
    }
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
          content:
            'Shop jackets, LCD screens, women’s t-shirts and jewelry at GLOBAL BAZAR. Fast delivery, secure checkout, easy returns.'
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

  // Allow importing media if you ever import .mp4/.webm from code (NOT needed for /public paths)
  vite: {
    assetsInclude: ['**/*.mp4', '**/*.webm']
  },

  sourcemap: { server: true, client: false },

  nitro: {
    // ok in Nuxt 3/4; if VS Code still flags it, you can remove it (it’s optional)
    compressPublicAssets: true
  },

  devtools: { enabled: true }
})
  