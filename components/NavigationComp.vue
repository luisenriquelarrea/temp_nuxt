<template>
    <div>
        <aside class="menu my-nav no-print">
            <p class="menu-label">
                General
            </p>
            <ul class="menu-list">
                <li v-for="seccion in seccion_menu" :key="seccion.seccion_menu_id">
                    <NuxtLink :to="{
                            name: seccion.seccion_menu_descripcion 
                        }" 
                        class="router-link-active has-icon">
                        <span class="icon"><i class="mdi mdi-desktop-mac"></i></span>
                        <span class="menu-item-label"> {{ seccion.seccion_menu_navbar_label }} </span>
                    </NuxtLink>
                </li>
            </ul>
            <button class="button is-danger" @click="logout">Log out</button>
        </aside>
    </div><!-- root node -->
</template>

<script setup lang="ts">
    const attrs = useAttrs();
    const credentials: any = attrs.credentials;
    const { getNavLinks } = useApi();
    var seccion_menu: any = [];
console.log(credentials);
    getNavLinks(credentials.grupo.id).then(response => {
        console.log("Marilu Barcenas");
        seccion_menu = response;
        console.log(seccion_menu);
    });

    const logout = () => {
        const useAuth = useAuthenticationStore();
        useAuth.credentials = null
        navigateTo('/')
    };
</script>