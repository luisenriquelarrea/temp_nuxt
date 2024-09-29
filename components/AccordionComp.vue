<template>
    <div>
        <button v-for="seccion in seccion_menu" :key="seccion.id" class="w3-button w3-block w3-left-align">
            <p>
                <NuxtLink :to="{
                        name: seccion.descripcion,
                    }" class="router-link-active has-icon" >
                    <span class="icon"><i class="mdi mdi-desktop-mac"></i></span>
                    <span class="menu-item-label"> {{ seccion.navbarLabel }} </span>
                </NuxtLink>
                <i className="fa fa-angle-down fa-fw" aria-hidden="true" style="float: right"></i>
            </p>
        </button>
    </div>
</template>

<script setup lang="ts">
    const { getNavLinks } = useApi();
    const attrs = useAttrs();
    const credentials: any = attrs.credentials;
    const seccion_menu: any = ref([]);

    getNavLinks(credentials.grupo.id).then(response => {
        seccion_menu.value = response
        console.log(seccion_menu.value);
    });
</script>