<template>
    <div>
        <FiltersComponent v-if="documentIsReady"
            :seccionMenuId="attrs.seccionMenuId"
            :seccionMenu="attrs.seccionMenu"
            :inputsFilters="inputsFilters"
            @setFilterdata="setFilterdata"
            @setTable="setTable" />
        <TableComponent v-if="documentIsReady"
            :key="control"
            :tableColumns="tableColumns"
            :tableActions="tableActions"
            :datatable="datatable"
            :functions="functions"
            :userId="attrs.credentials.userId"
            @setFormdata="setFormdata" />
        <ModalUpdate v-if="showModal"
            :recordId="recordId"
            :record="record"
            :inputs="inputsModal"
            :seccionMenuId="attrs.seccionMenuId"
            :seccionMenu="attrs.seccionMenu"
            :formdata="formdata"
            @setShowModal="setShowModal"
            @setTable="setTable" />
        <PaginationComponent v-if="documentIsReady"
            style="margin-top: 20px;"
            :currentPage="currentPage"
            :limit="limit"
            :maxButtons="maxButtons"
            :totalPages="totalPages"
            :paginationButtons="paginationButtons"
            @setCurrentPage="setCurrentPage"
            @setPaginationButtons="setPaginationButtons"
            @renderPaginationButtons="renderPaginationButtons"
            @renderPaginationButtonsReverse="renderPaginationButtonsReverse"
            @setFilterData="setFilterData"
            @setTable="setTable" />
        <download-excel v-if="xlsIsReady"
            style="margin-top: 20px;"
            class="button"
            :data="datatable"
            :fields="xlsColumns"
            type="xlsx"
            :name="attrs.seccionMenu+'.xlsx'">
            Excel
        </download-excel>
    </div>
</template>

<script setup>
    import DownloadExcel from "vue-json-excel3";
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
        objectClean,
        arrayColumn,
        arrayCombine
    } = useUtils();

    const attrs = useAttrs();

    const off = 0;
    const limit = 30;
    var currentPage = 1;
    var filterdata = {
        userId: attrs.credentials.userId,
        offset: off,
        limit: limit
    };

    const inputsFilters = ref([]);
    const xlsColumns = ref({});
    const tableColumns = ref([]);
    const tableActions = ref([]);
    const datatable = ref([]);
    const documentIsReady = ref(false);
    const xlsIsReady = ref(false);
    const control = ref(0);
    const inputsModal = ref([]);
    const showModal = ref(false);
    const recordId = ref(-1);
    const record = ref({});
    const formdata = ref({});

    const setFilterdata = (obj) => {
        filterdata = {
            ...filterdata, 
            ...obj
        };
    }

    const setFormdata = (obj) => {
        formdata.value = {
            ...formdata.value, 
            ...obj
        };
    }

    const setCurrentPage = () => {

    }

    const setPaginationButtons = () => {
        
    }

    const renderPaginationButtons = () => {
        
    }

    const renderPaginationButtonsReverse = () => {
        
    }

    const setFilterData = () => {
        
    }

    const update = (id) => {
        getById(attrs.seccionMenu, id).then(recordResponse => {
            getInputs(attrs.seccionMenuId, 'modifica').then(response => {
                inputsModal.value = response;
                recordId.value = id;
                record.value = recordResponse;
                showModal.value = true;
            }).catch(error => console.error(error));
        }).catch(error => console.error(error));
    }
    
    const eliminar = (recordId) => {
        deleteRecord(attrs.seccionMenu, recordId).then(response => {
            setTable(0);
        }).catch(error => console.error(error));
    }

    const changeStatus = (recordId) => {
        getById(attrs.seccionMenu, recordId).then((data) => {
            data.userUpdatedId = attrs.credentials.userId;
            data.updatedAt = mysqlTimeStamp();
            data.status = flipStatus(data.status);
            updateRecord(attrs.seccionMenu, recordId, data).then(response => {
                setTable(0);
            }).catch(error => console.error(error));
        }).catch(error => console.error(error));
    }
    
    const functions = ref({
        changeStatus: changeStatus,
        eliminar: eliminar,
        update: update
    });

    onMounted(async () => {
        await nextTick();
        await getInputs(attrs.seccionMenuId, 'filtro').then(response => {
            inputsFilters.value = response;
        });
        await getInputs(attrs.seccionMenuId, 'lista').then(response => {
            const labels = arrayColumn(response, "inputLabel");
            const columns = arrayColumn(response, "inputName");
            xlsColumns.value = arrayCombine(labels, columns);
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

    const setTable = async (offset) => {
        const fd = objectClean(filterdata);
        if(fd.limit === undefined)
            fd.limit = limit;
        fd.offset = offset;
        await getSeccionMenuListFiltered(attrs.seccionMenu, fd).then(response => {
            datatable.value = response;
            control.value = flipStatus(control.value);
            documentIsReady.value = true;
            xlsIsReady.value = true;
        });
    }
</script>