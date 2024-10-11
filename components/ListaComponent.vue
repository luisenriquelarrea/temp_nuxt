<template>
    <div>

    </div>
</template>

<script setup lang="ts">
    const { 
        getInputs, 
        getNavbarActions,
        getTableActions 
    } = useApi();
    const attrs: any = useAttrs();
    const seccionMenuId = attrs.seccionMenuId;
    const grupoId = attrs.grupo.id;

    onMounted(async () => {
        await nextTick();
        await getInputs(seccionMenuId, 'filtro').then(response => {
            console.log(response);
        });
        await getInputs(seccionMenuId, 'lista').then(response => {
            console.log(response);
        });
        await getNavbarActions(seccionMenuId, grupoId).then(response => {
            console.log(response);
        });
        await getTableActions(seccionMenuId, grupoId).then(response => {
            console.log(response);
        });
    });
</script>