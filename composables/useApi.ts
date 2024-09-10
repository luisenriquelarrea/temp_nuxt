export const useApi = () => {
    const authentication = async(username: string, password: string) => {
        const config = useRuntimeConfig();
        console.log(config.public.baseURL)
        const data = await $fetch('user/authen', {
                baseURL: config.public.baseURL,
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
                    console.log(request);
                },
                onRequestError({ request, options, error }) {
                    // Handle the request errors
                    console.log(error);
                },
                onResponse({ request, response, options }) {
                    // Process the response data
                    console.log(response);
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