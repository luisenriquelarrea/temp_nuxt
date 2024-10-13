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

    const getInputs = async (seccionMenuId:number, columna: string) => {
        return await $fetch('/api/otherService/seccion_menu_input/inputs', {
            method: 'POST',
            body: JSON.stringify({ 
                'seccionMenuId': seccionMenuId,
                'columna': columna
            })
        });
    }

    const getNavbarActions = async (seccionMenuId:number, grupoId: number) => {
        return await $fetch('/api/otherService/accion_grupo/allowed_navbar', {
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

    const getSeccionMenu = async (seccionMenu: string) => {
        return await $fetch('/api/otherService/seccion_menu/descripcion', {
            method: 'POST',
            body: JSON.stringify({
                descripcion: seccionMenu
            })
        });
    }

    const getSeccionMenuListFiltered = async(seccionMenu: string, formdata: any) => {
        return await $fetch('/api/otherService/'+seccionMenu+"/filteredList", {
            method: 'POST',
            body: JSON.stringify(formdata),
        });
    }

    const getTableActions = async (seccionMenuId:number, grupoId: number) => {
        return await $fetch('/api/otherService/accion_grupo/allowed_table_actions', {
            method: 'POST',
            body: JSON.stringify({
                seccionMenuId: seccionMenuId,
                grupoId: grupoId
            })
        });
    }

    return {
        authentication,
        getBreadcrumbs,
        getNavLinks,
        getSeccionMenu,
        getInputs,
        getNavbarActions,
        getTableActions,
        getSeccionMenuListFiltered
    }
}