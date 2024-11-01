<template>
    <div>
        <TableComponent v-if="documentIsReady"
            :tableColumns="tableColumns"
            :tableActions="tableActions"
            :datatable="datatable"
            :functions="functions" />
    </div>
</template>

<script setup lang="ts">
    const { 
        deleteRecord,
        getById,
        getInputs, 
        getNavbarActions,
        getTableActions,
        getSeccionMenuListFiltered,
        updateRecord
    } = useApi();
    const {
        flipStatus,
        mysqlTimeStamp,
        objectClean
    } = useUtils();

    const attrs: any = useAttrs();

    const off = 0;
    const limit = 30;
    const filterData = {
        userId: attrs.credentials.userId,
        offset: off,
        limit: limit
    };

    const update = (recordId: number) => {
        getById(attrs.seccionMenu, recordId).then(response => {
            console.log(response);
        }).catch(error => console.error(error));
    }
    
    const eliminar = (recordId: number) => {
        deleteRecord(attrs.seccionMenu, recordId).then(response => {
            console.log(response);
        }).catch(error => console.error(error));
    }

    const changeStatus = (recordId: number) => {
        getById(attrs.seccionMenu, recordId).then((data: any) => {
            data.userUpdatedId = attrs.credentials.userId;
            data.updatedAt = mysqlTimeStamp();
            data.status = flipStatus(data.status);
            updateRecord(attrs.seccionMenu, recordId, data).then(response => {
                console.log(response);
            }).catch(error => console.error(error));
        }).catch(error => console.error(error));
    }
    
    const functions: any = ref({
        changeStatus: changeStatus,
        eliminar: eliminar,
        update: update
    });
    const tableColumns: any = ref([]);
    const tableActions: any = ref([]);
    const datatable: any = ref([]);
    const documentIsReady = ref(false);

    onMounted(async () => {
        await nextTick();
        await getInputs(attrs.seccionMenuId, 'filtro').then(response => {
            console.log(response);
        });
        await getInputs(attrs.seccionMenuId, 'lista').then(response => {
            console.log(response);
            tableColumns.value = response;
        });
        await getNavbarActions(attrs.seccionMenuId, attrs.credentials.grupo.id).then(response => {
            console.log(response);
        });
        await getTableActions(attrs.seccionMenuId, attrs.credentials.grupo.id).then(response => {
            console.log(response);
            tableActions.value = response;
        });
        await setTable(0);
    });

    const setTable = async (offset: number) => {
        const fd = objectClean(filterData);
        if(fd.limit === undefined)
            fd.limit = limit;
        fd.offset = offset;
        await getSeccionMenuListFiltered(attrs.seccionMenu, fd).then(response => {
            console.log(response);
            datatable.value = response;
            documentIsReady.value = true;
        });
    }
</script>