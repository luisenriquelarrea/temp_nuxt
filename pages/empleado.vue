<template>
    <div>
        <nav class="breadcrumb no-print" aria-label="breadcrumbs">
            <ul>
                <li class="my-bread"><b> {{ seccion_menu_desc }} </b></li>
                <li><a @click="navigateBread('lista')">Lista</a></li>
                <li><a @click="navigateBread('nuevo')">Nuevo registro</a></li>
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
    const breadcrumbs = ref({
        lista: false,
        nuevo: false
    })

    const navigateBread = (breadcrumb) => {
        for(const prop in breadcrumbs.value)
            breadcrumbs.value[prop] = false
        for(const prop in breadcrumbs.value) {
            (prop === breadcrumb) ? breadcrumbs.value[prop] = true : false
        }
    }
</script>