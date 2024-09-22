import { defineStore } from 'pinia'
const { authentication } = useApi();

export const useAuthStore = defineStore('auth', () => {
    const credentials = ref(null)

    const isAuthenticated = computed( () => {
        return credentials.value
    })

    const setCredentials = (c: any) => {
        credentials.value = c
    };
    
    const auth = (username: string, password: string) => {
        authentication(username, password).then(response => {
            console.log(response);
        });
    };

    return{
        credentials,
        auth,
        setCredentials,
        isAuthenticated
    }
},{persist: true})