<template>
    <div>
        <my-message 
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
            @filterTable="filtrar_table_data" />
        <table id="myTable" class="table is-bordered display">
            <thead>
                <tr>
                    <th v-for="(column, index) in array_column(table_properties, 'input_label')" 
                        :key="index"> {{column}}
                    </th>
                    <th class="no-print">Acciones</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="(item, index) in table_data" :key="index">
                    <td v-for="(column, indexColumn) in array_column(table_properties, 'input_name')" 
                        :key="indexColumn" :class="(item['status'] === 0) ? 'record-inactive' : ''">{{item[column]}}
                    </td>
                    <td class="no-print">
                        <i v-for="(action, idx) in table_actions" 
                            :key="idx"
                            class="material-icons"
                            @click="handle_function_call(action.call_method, item['id'], item['status'])">
                            {{ (action.call_method !== 'change_status') 
                                ? action.icon : 
                                (action.descripcion === 'deactivate' && item['status'] === 0) ? '' : 
                                (action.descripcion === 'deactivate' && item['status'] === 1) ? 'pause' : 
                                (action.descripcion === 'activate' && item['status'] === 0) ? 'play_circle' : '' }}
                        </i>
                    </td>
                </tr>
            </tbody>
        </table>
        <download-excel 
            v-if="xls_button"
            class="button"
            :data="table_data"
            :fields="table_fields"
            :name="seccion_menu_desc+'.xlsx'">
            Excel
        </download-excel>
    </div><!-- root node -->
</template>

<script setup>
    import DataTable from 'datatables.net-dt'
    import DownloadExcel from "vue-json-excel3";
    const attrs = useAttrs()
    const seccion_menu_id = attrs.seccion_menu_id
    const seccion_menu_desc = attrs.seccion_menu_desc
    const item_id = ref(-1)
    const table_properties = ref({})
    const table_fields = ref({})
    const table_data = ref([])
    const table_actions = ref({})
    const my_message = ref(false)
    const header = ref(null)
    const message = ref(null)
    const is_success = ref(null)
    const is_error = ref(null)
    const xls_button = ref(false)

    const get_item_id = computed(() => {
        return item_id.value
    })

    const toggle_modal = (id) => {
        item_id.value = id
    };

    const array_column = (array, column) => {
        if(array.length > 0)
            return array.map(item => item[column])
    };

    const array_combine = (keys, values) => {
        if(keys.length > 0 && values.length > 0)
            return keys.reduce((r, e, i) => (r[e] = values[i], r), {})
    };

    const handle_function_call = (funct, id, ...args) => {
        switch(funct){
            case 'delete':
                delete_item(id)
            break;
            case 'update':
                toggle_modal(id)
            break;
            case 'change_status':
                change_status(id, args[0])
            break;
        }
    };

    const show_message = (h, m, is_s) => {
        header.value = h
        message.value = m
        is_success.value = is_s
        is_error.value = !is_s
        my_message.value = true
    };

    const close_message = () => {
        header.value = null
        message.value = null
        is_success.value = null
        is_error.value = null
        my_message.value = false
    };

    const change_status = async (id, status) => {
        status = (parseInt(status) === 1) ? 0 : 1
        const { data: response, pending, error, refresh } = await useFetch(
            'http://127.0.0.1:8000/api/'+seccion_menu_desc+'/'+id, {
                method: 'PUT',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ 
                    'status': status
                }),
                onRequest({ request, options }) {
                    // Set the request headers
                    options.headers = options.headers || {}
                    options.headers.authorization = '...'
                },
                onRequestError({ request, options, error }) {
                    // Handle the request errors
                },
                onResponse({ request, response, options }) {
                    // Process the response data
                    assign_table_data()
                },
                onResponseError({ request, response, options }) {
                    // Handle the response errors
                }
            }
        )
    };

    const delete_item = async (id) => {
        const { data: response, pending, error, refresh } = await useFetch(
            'http://127.0.0.1:8000/api/'+seccion_menu_desc+'/'+id, {
                method: 'DELETE',
                onRequest({ request, options }) {
                    // Set the request headers
                    options.headers = options.headers || {}
                    options.headers.authorization = '...'
                },
                onRequestError({ request, options, error }) {
                    // Handle the request errors
                },
                onResponse({ request, response, options }) {
                    // Process the response data
                    assign_table_data()
                },
                onResponseError({ request, response, options }) {
                    // Handle the response errors
                }
            }
        )
    };

    const has_xls_button = async () => {
        const useAuth = useAuthStore()
        const credentials = JSON.parse(useAuth.credentials)
        const { data, pending, error, refresh } = await useFetch(
            'http://127.0.0.1:8000/api/accion_grupo/has_xls_button', {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ 
                    'seccion_menu_id': seccion_menu_id,
                    'grupo_id': credentials.grupo_id
                }),
                onRequest({ request, options }) {
                    // Set the request headers
                    options.headers = options.headers || {}
                    options.headers.authorization = '...'
                },
                onRequestError({ request, options, error }) {
                    // Handle the request errors
                },
                onResponse({ request, response, options }) {
                    // Process the response data
                },
                onResponseError({ request, response, options }) {
                    // Handle the response errors
                }
            }
        )
        return data
    };

    const get_table_actions = async () => {
        const useAuth = useAuthStore()
        const credentials = JSON.parse(useAuth.credentials)
        const { data, pending, error, refresh } = await useFetch(
            'http://127.0.0.1:8000/api/accion_grupo/allowed_table_actions', {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ 
                    'seccion_menu_id': seccion_menu_id,
                    'grupo_id': credentials.grupo_id
                }),
                onRequest({ request, options }) {
                    // Set the request headers
                    options.headers = options.headers || {}
                    options.headers.authorization = '...'
                },
                onRequestError({ request, options, error }) {
                    // Handle the request errors
                },
                onResponse({ request, response, options }) {
                    // Process the response data
                },
                onResponseError({ request, response, options }) {
                    // Handle the response errors
                }
            }
        )
        return data
    };

    const get_table_properties = async () => {
        const { data, pending, error, refresh } = await useFetch(
            'http://127.0.0.1:8000/api/seccion_menu_input/table_columns', {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ 
                    'seccion_menu_id': seccion_menu_id
                }),
                onRequest({ request, options }) {
                    // Set the request headers
                    options.headers = options.headers || {}
                    options.headers.authorization = '...'
                },
                onRequestError({ request, options, error }) {
                    // Handle the request errors
                },
                onResponse({ request, response, options }) {
                    // Process the response data
                },
                onResponseError({ request, response, options }) {
                    // Handle the response errors
                }
            }
        )
        return data
    };

    const filtrar_table_data = async (filtrodata) => {
        const { data, pending, error, refresh } = await useFetch(
            'http://127.0.0.1:8000/api/'+seccion_menu_desc+'/data_filtered', {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(filtrodata.value),
                onRequest({ request, options }) {
                    // Set the request headers
                    options.headers = options.headers || {}
                    options.headers.authorization = '...'
                },
                onRequestError({ request, options, error }) {
                    // Handle the request errors
                },
                onResponse({ request, response, options }) {
                    // Process the response data
                    table_data.value = response._data
                },
                onResponseError({ request, response, options }) {
                    // Handle the response errors
                }
            }
        );
    };

    const get_table_data = async () => {
        const { data, pending, error, refresh } = await useFetch(
            'http://127.0.0.1:8000/api/'+seccion_menu_desc, {
                onRequest({ request, options }) {
                    // Set the request headers
                    options.headers = options.headers || {}
                    options.headers.authorization = '...'
                },
                onRequestError({ request, options, error }) {
                    // Handle the request errors
                },
                onResponse({ request, response, options }) {
                    // Process the response data
                },
                onResponseError({ request, response, options }) {
                    // Handle the response errors
                }
            }
        );
        return data
    };

    const assign_table_data = async () => {
        await get_table_data().then(function(response){
            table_data.value = response.value
        })
    }

    onMounted(async () => {
        await nextTick();
        await get_table_actions().then(function(response){
            table_actions.value = response.value
        })
        await get_table_properties().then(function(response){
            table_properties.value = response.value
            table_fields.value = array_combine(
                array_column(table_properties.value, 'input_label'), 
                array_column(table_properties.value, 'input_name')
            )
        })
        await has_xls_button().then(function(response){
            if(response.value.length > 0)
                xls_button.value = true
        })
        await assign_table_data()
        const table = new DataTable('#myTable', {
            searching: false,
            responsive: true,
            language: {
                url: '//cdn.datatables.net/plug-ins/1.13.7/i18n/es-ES.json',
            },
        });
    });
</script>