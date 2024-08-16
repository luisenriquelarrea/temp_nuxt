import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', () => {
    const credentials = ref(null)

    const isAuthenticated = computed( () => {
        return credentials.value
    })

    const set_credentials = (c: any) => {
        credentials.value = c
    };
    
    const authorize = async(usern: string, passw: string) => {
        const config = useRuntimeConfig()
        const { data, pending, error, refresh } = await useFetch('user/authen', {
                baseURL:config.public.baseURL,
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ 
                    'username': usern, 
                    'password': passw 
                }),
                onRequest({ request, options }) {
                    // Set the request headers
                    options.headers = options.headers || {}
                    //options.headers.authorization = '...'
                },
                onRequestError({ request, options, error }) {
                    // Handle the request errors
                },
                onResponse({ request, response, options }) {
                    // Process the response data
                },
                onResponseError({ request, response, options }) {
                    // Handle the response errors
                }
            }
        )
        return data
    };

    return{
        credentials,
        authorize,
        set_credentials,
        isAuthenticated
    }
},{persist: true})