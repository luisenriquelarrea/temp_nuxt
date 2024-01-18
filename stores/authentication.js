import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', () => {
    const authorized = ref(null)

    const isAuthenticated = computed( () => {
        return authorized.value
    })

    const set_authorized = (credentials) => {
        authorized.value = credentials
    };
    
    const authorize = async(usern, passw) => {
        const url = 'http://127.0.0.1:8000/api/user/authen'
        const { data, pending, error, refresh } = await useFetch(url, {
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
                    options.headers.authorization = '...'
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
        authorized,
        authorize,
        set_authorized,
        isAuthenticated
    }
},{persist: true})