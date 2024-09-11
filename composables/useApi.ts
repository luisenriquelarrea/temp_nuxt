export const useApi = () => {
    const authentication = async(username: string, password: string) => {
        const config = useRuntimeConfig();
        console.log(config.public.baseURL)
        return await $fetch('user/authen', {
            baseURL: config.public.baseURL,
            method: 'POST',
            body: { hello: 'world '}
          });
    }

    const getSeccionMenus = async() => {
        const config = useRuntimeConfig();
        console.log(config.public.baseURL)
        return await $fetch('seccion_menu', {
            baseURL: config.public.baseURL,
            method: 'GET'
        });
    }

    return {
        authentication,
        getSeccionMenus
    }
}