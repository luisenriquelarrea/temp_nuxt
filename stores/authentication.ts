import { defineStore } from 'pinia'


export const useAuthStore = defineStore('auth', () => {
    const credentials = ref(null)

    const isAuthenticated = computed( () => {
        return credentials.value
    })

    const setCredentials = (c: any) => {
        credentials.value = c
    };
    
    const authentication = async(username: string, password: string) => {
        const { authentication } = useApi();
        return authentication(username, password);
    };

    return{
        credentials,
        authentication,
        setCredentials,
        isAuthenticated
    }
},{persist: true})