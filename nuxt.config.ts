// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: [
    '@pinia/nuxt',
    '@pinia-plugin-persistedstate/nuxt',
  ],
  app: { 
    head: {
      title: 'Contplusplus',
      meta: [{
        'name': 'viewport',
        'content': 'width=device-width, initial-scale=1'
      }],
    }
  }
})
