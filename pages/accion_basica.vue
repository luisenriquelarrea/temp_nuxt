<template>
    <div>
        <!--<nav class="breadcrumb no-print" aria-label="breadcrumbs">
            <ul>
                <li class="my-bread"><b> {{ seccion_menu }} </b></li>
                <li v-for="(breadcrumb, index) in breadcrumbs" :key="index">
                    <a @click="navigate_breadcrumb(breadcrumb.call_method)">{{ breadcrumb.label }}</a>
                </li>
            </ul>
        </nav>
        <my-form-alta 
            v-if="breadcrumbs_states.create"
            :seccion_menu_id="seccion_menu_id"
            :seccion_menu_desc="seccion_menu" />
        <my-table 
            v-if="breadcrumbs_states.read"
            :seccion_menu_id="seccion_menu_id" 
            :seccion_menu_desc="seccion_menu" /> -->
    </div>
</template>

<script setup lang="ts">
    const { 
        getSeccionMenu, 
        getBreadcrumbs 
    } = useApi();
    const route = useRoute();
    const useAuth = useAuthenticationStore();
    const credentials: any = useAuth.credentials;
    if(credentials === null)
        navigateTo('/login');
    const seccionMenuDesc = route.path.replace("/", "");
    /*const seccion_menu = route.name;
    const seccion_menu_id = route.params.seccion_menu_id;
    const credentials = ref(route.params.credentials);
    
    const breadcrumbs = ref({})
    const accion_default = ref({})
    const breadcrumbs_states = ref({})

    const array_column = (array, column) => {
        if(array.length > 0)
            return array.map(item => item[column])
    };*/

    /*const get_accion_default = async () => {
        const { data, pending, error, refresh } = await useFetch(
            'http://127.0.0.1:8000/api/accion_basica/defaults_navbar', {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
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
    };*/

    /*const get_navbar_permissions = async () => {
        const useAuth = useAuthStore()
        const credentials = JSON.parse(useAuth.credentials)
        const { data, pending, error, refresh } = await useFetch(
            'http://127.0.0.1:8000/api/accion_grupo/allowed_navbar', {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ 
                    'seccion_menu_id': seccion_menu_id.value,
                    'grupo_id': credentials.grupo_id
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
    };*/

    /*const get_seccion_menu = async () => {
        const { data, pending, error, refresh } = await useFetch(
            'http://127.0.0.1:8000/api/seccion_menu/desc', {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ 
                    'seccion_menu': seccion_menu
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
    };*/

    /*const navigate_breadcrumb = (breadcrumb) => {
        for(const prop in breadcrumbs_states.value)
            breadcrumbs_states.value[prop] = false
        for(const prop in breadcrumbs_states.value)
            (prop === breadcrumb) ? breadcrumbs_states.value[prop] = true : false
    }*/

    onMounted(async () => {
        await nextTick();
        getSeccionMenu(seccionMenuDesc).then(response => {
            console.log(response);
            getBreadcrumbs(response.id, credentials.grupo.id).then(response => {
                console.log(response);
            });
        });
        /*getBreadcrumbs(seccion_menu_id, credentials.grupo.id).then(response => {
            console.log(response);
        });
        await get_seccion_menu().then(function(response){
            if(response.value.length > 0){
                seccion_menu_id.value = response.value[0].seccion_menu_id
            }
        })
        await get_accion_default().then(function(response){
            accion_default.value = response.value
            array_column(accion_default.value, 'call_method').forEach(key => {
                breadcrumbs_states.value[key] = false
            })
        })
        get_navbar_permissions().then(function(response){
            breadcrumbs.value = response.value
        })*/
    });
</script>