export const useApi = () => {
    const authentication = async(username: string, password: string) => {
        const config = useRuntimeConfig()
        const { data, status, error, refresh, clear } = await useFetch('user/authen', {
                baseURL:config.public.baseURL,
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ 
                    username: username, 
                    password: password 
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
        );
        return data;
    }

    return {
        authentication,
    }
}