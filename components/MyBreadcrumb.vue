<template>
    <div>
        <nav class="breadcrumb" aria-label="breadcrumbs">
            <ul>
                <li class="my-bread"><b> {{ seccion_menu_desc }} </b></li>
                <li><NuxtLink to="#">Nuevo registro</NuxtLink></li>
                <li><NuxtLink to="#">Lista</NuxtLink></li>
            </ul>
        </nav>
    </div><!-- root node -->
</template>

<script setup>
    const attrs = useAttrs()
    const seccion_menu_desc = attrs.seccion_menu_desc
</script>