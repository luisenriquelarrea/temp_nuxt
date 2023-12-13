<template>
    <aside class="aside is-placed-left is-expanded">
        <div class="aside-tools">
            <div class="aside-tools-label">
                <span><b>corporativo EM3</b></span>
            </div>
        </div>
        <div class="menu is-menu-main">
            <p class="menu-label">Generales</p>
            <ul class="menu-list">
                <li v-for="seccion_m in seccion_menu" :key="seccion_m.seccion_menu_id">
                    <NuxtLink :to="{
                            name: 'seccion_m.descripcion', 
                            params: { 
                                seccion_menu_id: seccion_m.seccion_menu_id,
                                seccion_menu_desc: seccion_m.seccion_menu_descripcion
                            } 
                        }" 
                        class="is-active router-link-active has-icon">
                        <span class="icon"><i class="mdi mdi-desktop-mac"></i></span>
                        <span class="menu-item-label"> {{ seccion_m.navbar_label }} </span>
                    </NuxtLink>
                </li>
            </ul>
        </div>
    </aside>
</template>

<script setup>
    const url = 'http://127.0.0.1:8000/api/seccion_menu'
    const { data: seccion_menu, pending, error, refresh } = await useFetch(url, {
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
</script>