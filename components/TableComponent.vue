<template>
    <div>
        <!--<my-message 
            v-if="my_message"
            :is_success="is_success"
            :is_error="is_error"
            :header="header"
            :message="message"
            :key="my_message"
            @closeMyMessage="close_message"/>
        <my-modal-update 
            v-if="get_item_id > 0" 
            :item_id="get_item_id" 
            :seccion_menu_id="seccion_menu_id"
            :seccion_menu_desc="seccion_menu_desc"
            :isActive="true"
            @refreshTable="assign_table_data"
            @showMessage="show_message"
            :key="get_item_id" />
        <my-filter 
            :seccion_menu_id="seccion_menu_id" 
            @filterTable="filtrar_table_data" /> -->
        <table id="myTable" class="table is-bordered display">
            <thead>
                <tr>
                    <th v-if="Object.keys(tableActions).length > 0" class="no-print">Acciones</th>
                    <th v-for="(column, index) in arrayColumn(tableColumns, 'inputLabel')" 
                        :key="index"> {{column}}
                    </th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="(item, index) in datatable" :key="index">
                    <td v-if="Object.keys(tableActions).length > 0" class="no-print">
                        <i v-for="(action, idx) in tableActions" 
                            :key="idx"
                            class="material-icons" >
                            {{ (action.call_method !== 'change_status') 
                                ? action.icon : 
                                (action.descripcion === 'deactivate' && item['status'] === 0) ? '' : 
                                (action.descripcion === 'deactivate' && item['status'] === 1) ? 'pause' : 
                                (action.descripcion === 'activate' && item['status'] === 0) ? 'play_circle' : '' }}
                        </i>
                    </td>
                    <td v-for="(column, indexColumn) in arrayColumn(tableColumns, 'inputName')" 
                        :key="indexColumn" :class="(item['status'] === 0) ? 'record-inactive' : ''">{{item[column]}}
                    </td>
                </tr>
            </tbody>
        </table>
        <!--<download-excel 
            v-if="xls_button"
            class="button"
            :data="table_data"
            :fields="table_fields"
            :name="seccion_menu_desc+'.xlsx'">
            Excel
        </download-excel> -->
    </div><!-- root node -->
</template>

<script setup>
    import DataTable from 'datatables.net-dt'
    import DownloadExcel from "vue-json-excel3";
    
    const attrs = useAttrs();
    const tableColumns = ref(attrs.tableColumns);
    const tableActions = ref(attrs.tableActions);
    const datatable = ref(attrs.datatable);

    const {
        arrayColumn
    } = useUtils();

    onMounted(async () => {
        await nextTick();
        const table = new DataTable('#myTable', {
            searching: false,
            responsive: true,
            language: {
                url: 'https://cdn.datatables.net/plug-ins/1.13.7/i18n/es-ES.json',
            },
        });
    });
</script>