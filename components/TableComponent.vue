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
                <tr v-for="(record, index) in datatable" :key="index">
                    <td v-if="Object.keys(tableActions).length > 0" class="no-print">
                        <template v-for="(action, index) in tableActions" >
                            <div v-html="renderAction(action, record)"></div>
                        </template>
                    </td>
                    <td v-for="(column, index) in arrayColumn(tableColumns, 'inputName')" 
                        :key="index" :class="(record['status'] === 0) ? 'record-inactive' : ''">{{record[column]}}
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

    const handleAction = (action) => {
        //const recordId = record.id;
        console.log(action);
        /*props.setRecordId(recordId);
        props.setFormData({
            'userUpdatedId': props.userId,
            'updatedAt': mysqlTimeStamp()
        });
        if(props.functions[action]){
            props.functions[action](recordId);
        }*/
    }

    const renderAction = (action, record) => {
        if(action.callMethod === "xls")
            return null;
        /*return () => h('i', {
            class: "fa fa-"+action.icon+" fa-fw",
            onClick: () => handleAction(String(action.callMethod), record)
        });*/
        return `<i 
                key=${ action.id } 
                title=${ action.label }
                class="fa fa-${action.icon} fa-fw"
                ${ () => handleAction(action.callMethod)}" >

                </i>`;
        /*if(action.callMethod !== "changeStatus")
            return <i 
                key={ action.id } 
                title={ action.label }
                :class="'fa fa-'+action.icon+' fa-fw'"
                @click="handleAction(String(action.callMethod), record)" >

                </i>
        if(action.descripcion === "deactivate" && parseInt(record.status) === 0)
            return null;
        if(action.descripcion === "deactivate" && parseInt(record.status) === 1)
            return <i 
                key={ action.id } 
                title={ action.label }
                className={`fa fa-pause fa-fw`}
                style={{"fontSize": '14px'}}
                onClick={() => handleAction(String(action.callMethod), record) } >

                </i>
        if(action.descripcion === "activate" && parseInt(record.status) === 0)
            return <i 
                key={ action.id } 
                title={ action.label }
                className={`fa fa-play fa-fw`}
                style={{"fontSize": '14px'}}
                onClick={() => handleAction(String(action.callMethod), record) } >

                </i>*/
        return null;
    }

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