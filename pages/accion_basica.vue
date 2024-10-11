<template>
    <div>
        <nav class="breadcrumb no-print" aria-label="breadcrumbs">
            <ul>
                <li><a class="my-bread"><b>{{ navbarLabel }}</b></a></li>
                <li v-for="(breadcrumb, index) in breadcrumbs" :key="index">
                    <a>
                        <i class="fa fa-{{ breadcrumb.icon }} fa-fw"></i>
                            {{ breadcrumb.label }}
                    </a>
                </li>
            </ul>
        </nav>
        <ListaComponent 
            :seccionMenuId="seccionMenuId"
            :grupo="grupo" />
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
    const seccionMenuId = ref(-1);
    const grupo = ref(credentials.grupo);
    const seccionMenuDesc = route.path.replace("/", "");
    const navbarLabel = ref("");
    const breadcrumbs: any = ref([]);

    /*const navigate_breadcrumb = (breadcrumb) => {
        for(const prop in breadcrumbs_states.value)
            breadcrumbs_states.value[prop] = false
        for(const prop in breadcrumbs_states.value)
            (prop === breadcrumb) ? breadcrumbs_states.value[prop] = true : false
    }*/

    onMounted(async () => {
        await nextTick();
        await getSeccionMenu(seccionMenuDesc).then(response => {
            seccionMenuId.value = response.id;
            navbarLabel.value = response.navbarLabel;
            getBreadcrumbs(response.id, credentials.grupo.id).then(response => {
                breadcrumbs.value = response;
            });
        });
        
    });
</script>