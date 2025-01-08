<template>
    <div>
        <TableComponent v-if="documentIsReady"
            :key="control"
            :tableColumns="tableColumns"
            :tableActions="tableActions"
            :datatable="datatable"
            :functions="functions"
            :userId="attrs.credentials.userId"
            :formdata="formdata" />
        <ModalUpdate v-if="showModal"
            :recordId="recordId"
            :record="record"
            :inputs="inputsModal"
            :seccionMenuId="attrs.seccionMenuId"
            :seccionMenu="attrs.seccionMenu"
            :formdata="formdata"
            @setShowModal="setShowModal"
            @setTable="setTable" />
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

    const update = (id: number) => {
        getById(attrs.seccionMenu, id).then(recordResponse => {
            getInputs(attrs.seccionMenuId, 'modifica').then(response => {
                console.log(record);
                inputsModal.value = response;
                recordId.value = id;
                record.value = recordResponse;
                showModal.value = true;
            }).catch(error => console.error(error));
        }).catch(error => console.error(error));
    }
    
    const eliminar = (recordId: number) => {
        deleteRecord(attrs.seccionMenu, recordId).then(response => {
            setTable(0);
        }).catch(error => console.error(error));
    }

    const changeStatus = (recordId: number) => {
        getById(attrs.seccionMenu, recordId).then((data: any) => {
            data.userUpdatedId = attrs.credentials.userId;
            data.updatedAt = mysqlTimeStamp();
            data.status = flipStatus(data.status);
            updateRecord(attrs.seccionMenu, recordId, data).then(response => {
                setTable(0);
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
    const control = ref(0);
    const inputsModal: any = ref([]);
    const showModal = ref(false);
    const recordId = ref(-1);
    const record: any = ref({});
    const formdata: any = ref({});

    onMounted(async () => {
        await nextTick();
        await getInputs(attrs.seccionMenuId, 'filtro').then(response => {

        });
        await getInputs(attrs.seccionMenuId, 'lista').then(response => {
            tableColumns.value = response;
        });
        await getNavbarActions(attrs.seccionMenuId, attrs.credentials.grupo.id).then(response => {
        });
        await getTableActions(attrs.seccionMenuId, attrs.credentials.grupo.id).then(response => {
            tableActions.value = response;
        });
        await setTable(0);
    });

    const setShowModal = () => {
        showModal.value = false;
    }

    const setTable = async (offset: number) => {
        const fd = objectClean(filterData);
        if(fd.limit === undefined)
            fd.limit = limit;
        fd.offset = offset;
        await getSeccionMenuListFiltered(attrs.seccionMenu, fd).then(response => {
            datatable.value = response;
            control.value = flipStatus(control.value);
            documentIsReady.value = true;
        });
    }
</script>