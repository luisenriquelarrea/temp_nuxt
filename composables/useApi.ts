export const useApi = () => {
    const authentication = async (username: string, password: string) => {
        return await $fetch('/api/otherService/authenticate', {
            method: 'POST',
            body: JSON.stringify({ username: username, password: password})
        });
    }

    const getSeccionMenus = async () => {
        const config = useRuntimeConfig();
        console.log(config.public.baseURL)
        return await $fetch('seccion_menu', {
            baseURL: config.public.baseURL,
            method: 'GET'
        });
    }

    return {
        authentication,
        //getSeccionMenus
    }
}