<template>
    <my-breadcrumb 
        :seccion_menu_desc="seccion_menu_desc" />
    <my-form-alta 
        :seccion_menu_id="seccion_menu_id"
        :seccion_menu_desc="seccion_menu_desc" />
    <my-table 
        :seccion_menu_id="seccion_menu_id" 
        :seccion_menu_desc="seccion_menu_desc" />
</template>

<script setup>
    const route = useRoute()
    const seccion_menu_id = route.query.seccion_menu_id
    const seccion_menu_desc = route.query.seccion_menu_desc
</script>