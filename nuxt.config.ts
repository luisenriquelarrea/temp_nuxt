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
      title: 'BAJIO SISTEMA',
      meta: [{
          'name': 'viewport',
          'content': 'width=device-width, initial-scale=1'
        },
      ],
    }
  }
})
