<template>
    <div>
        <my-modal-update 
            v-if="get_item_id > 0" 
            :item_id="get_item_id" 
            :seccion_menu_id="seccion_menu_id"
            :seccion_menu_desc="seccion_menu_desc"
            :isActive="true"
            @refreshTable="assign_table_data"
            :key="get_item_id" />
        <div class="columns is-multiline">
            <div class="column is-2" v-for="input in inputs_filtro" :key="input.id">
                <div class="field">
                    <label class="label"> {{ input.input_label }} </label>
                    <div class="control">
                        <input 
                            v-model="filtrodata[input.input_id]"
                            class="input is-info is-small" 
                            :name="input.input_id" 
                            :type="input.input_type" 
                            :placeholder="input.input_label" />
                    </div>
                </div>
            </div>
        </div>
        <div class="columns">
            <div class="column is-1">
                <button class="button is-small" @click="filtrar_table_data">Filtrar</button>
            </div>
            <div class="column is-1">
                <button class="button is-small" @click="limpiar_inputs_filtro">Limpiar</button>
            </div>
        </div>
        <table class="table is-bordered">
            <thead>
                <tr>
                    <th v-for="(column, index) in array_column(table_properties, 'input_label')" 
                        :key="index"> {{column}}
                    </th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="(item, index) in table_data" :key="index">
                    <td v-for="(column, indexColumn) in array_column(table_properties, 'input_name')" 
                        :key="indexColumn" :class="(item['status'] === 0) ? 'record-inactive' : ''">{{item[column]}}
                    </td>
                    <td>
                        <i class="material-icons" @click="toggle_modal(true, item['id'])">mode_edit</i>
                        <i class="material-icons" @click="delete_item(item['id'])">delete</i>
                        <i class="material-icons" @click="change_status(item['id'], item['status'])">
                            {{ (item['status'] === 0) ? 'play_circle' : 'pause' }}
                        </i>
                    </td>
                </tr>
            </tbody>
        </table>
    </div><!-- root node -->
</template>

<script setup>
    const attrs = useAttrs()
    const seccion_menu_id = attrs.seccion_menu_id
    const seccion_menu_desc = attrs.seccion_menu_desc
    const item_id = ref(-1)
    const table_data = ref({})
    const inputs_filtro = ref({})
    const filtrodata = ref({"seccion_menu_id":seccion_menu_id})

    const get_item_id = computed(() => {
        return item_id.value
    })

    const toggle_modal = (status, id) => {
        item_id.value = id
    };

    const array_column = (array, column) => {
        return array.map(item => item[column]);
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

    const { data: table_properties, pending, error, refresh } = await useFetch(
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

    const get_inputs_filtro = async () => {
        const { data, pending, error, refresh } = await useFetch(
            'http://127.0.0.1:8000/api/seccion_menu_input/inputs_filtro', {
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
        );
        return data
    };

    const limpiar_inputs_filtro = async () => {
        filtrodata.value = {"seccion_menu_id":seccion_menu_id}
        filtrar_table_data()
    }

    const filtrar_table_data = async () => {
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
        await get_inputs_filtro().then(function(response){
            inputs_filtro.value = response.value
        })
        await assign_table_data()
    });
</script>