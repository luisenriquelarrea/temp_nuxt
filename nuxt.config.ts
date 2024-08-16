// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },

  modules: [
    '@pinia/nuxt',
    '@pinia-plugin-persistedstate/nuxt',
  ],

  build: {
    transpile: ['pinia-plugin-persistedstate'],
  },

  app: { 
    head: {
      title: 'Nuxt Development',
      meta: [{
          'name': 'viewport',
          'content': 'width=device-width, initial-scale=1'
        },
      ],
    }
  },

  runtimeConfig: {
    public: {
      baseURL: process.env.BASE_URL || 'http://contpp_laravel.test/api/',
    },
  },

  compatibilityDate: '2024-08-15'
})