<template>
    <div>
        <nav class="breadcrumb no-print" aria-label="breadcrumbs">
            <ul>
                <li class="my-bread"><b> {{ seccion_menu_desc }} </b></li>
                <li v-for="(breadcrumb, index) in breadcrumbs" :key="index">
                    <a @click="navigateBread(breadcrumb.descripcion)">{{ breadcrumb.label }}</a>
                </li>
                <!--<li><a @click="navigateBread('lista')">Lista</a></li>
                <li><a @click="navigateBread('nuevo')">Nuevo registro</a></li>-->
            </ul>
        </nav>
        <my-form-alta 
            v-if="breadcrumbs.nuevo"
            :seccion_menu_id="seccion_menu_id"
            :seccion_menu_desc="seccion_menu_desc" />
        <my-table 
            v-if="breadcrumbs.lista"
            :seccion_menu_id="seccion_menu_id" 
            :seccion_menu_desc="seccion_menu_desc" />
    </div><!-- root node -->
</template>

<script setup>
    const route = useRoute()
    const seccion_menu_id = route.query.seccion_menu_id
    const seccion_menu_desc = route.query.seccion_menu_desc
    const breadcrumbs = ref({})

    const get_navbar_permissions = async () => {
        const useAuth = useAuthStore()
        const credentials = JSON.parse(useAuth.credentials)
        const { data, pending, error, refresh } = await useFetch(
            'http://127.0.0.1:8000/api/accion_grupo/allowed_navbar', {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ 
                    'seccion_menu_id': seccion_menu_id,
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
    };

    const navigateBread = (breadcrumb) => {
        for(const prop in breadcrumbs.value)
            breadcrumbs.value[prop] = false
        for(const prop in breadcrumbs.value) {
            (prop === breadcrumb) ? breadcrumbs.value[prop] = true : false
        }
    }

    onMounted(async () => {
        await nextTick();
        await get_navbar_permissions().then(function(response){
            breadcrumbs.value = response.value
        })
    });
</script>