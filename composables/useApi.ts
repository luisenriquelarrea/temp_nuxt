export const useApi = () => {
    const authentication = async (username: string, password: string) => {
        return await $fetch('/api/otherService/authenticate', {
            method: 'POST',
            body: JSON.stringify({
                username: username, 
                password: password
            })
        });
    }

    const getBreadcrumbs = async (seccionMenuId:number, grupoId: number) => {
        return await $fetch('/api/otherService/accion_grupo/allowed_breadcrumbs', {
            method: 'POST',
            body: JSON.stringify({
                seccionMenuId: seccionMenuId,
                grupoId: grupoId
            })
        });
    }

    const getNavLinks = async (grupoId: number) => {
        return await $fetch('/api/otherService/accion_grupo/allowed_menus', {
            method: 'POST',
            body: JSON.stringify({
                grupoId: grupoId
            })
        });
    }

    return {
        authentication,
        getBreadcrumbs,
        getNavLinks
    }
}