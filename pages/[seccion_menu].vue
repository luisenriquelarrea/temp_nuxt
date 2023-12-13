<template>
    <my-navigation />
    <my-table 
        :seccion_menu_id="seccion_menu_id" 
        :seccion_menu_desc="seccion_menu_desc" />
</template>

<script setup>
    const route = useRoute()
    const seccion_menu_id = route.params.seccion_menu_id
    const seccion_menu_desc = route.params.seccion_menu_desc
</script>