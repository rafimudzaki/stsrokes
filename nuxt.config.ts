// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss', '@pinia/nuxt'],

  tailwindcss: {
    config: {
      content: [
        './components/**/*.{js,vue,ts}',
        './layouts/**/*.vue',
        './pages/**/*.vue',
        './plugins/**/*.{js,ts}',
        './app.vue'
      ],
      theme: {
        extend: {
          colors: {
            dark: {
              900: '#0a0a0a',
              800: '#1a1a1a',
              700: '#2a2a2a',
              600: '#3a3a3a',
              500: '#4a4a4a',
            },
            accent: '#ff6b35'
          }
        }
      }
    }
  },

  imports: {
    autoImport: true
  },

  typescript: {
    strict: false,
    shim: true
  },

  compatibilityDate: '2025-07-15',
  devtools: { enabled: true }
})
