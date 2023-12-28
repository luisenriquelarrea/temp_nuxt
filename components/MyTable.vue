<template>
    <div>
    <my-modal :keyabc="item_id" />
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
                    :key="indexColumn">{{item[column]}}
                </td>
                <td>
                    <i class="material-icons" @click="toggle_modal(true, item['id'])">mode_edit</i>
                    <i class="material-icons" @click="delete_item(item['id'])">delete</i>
                    <i class="material-icons" @click="change_status(item['id'], item['status'])">pause</i>
                    <i class="material-icons" @click="change_status(item['id'], item['status'])">play_circle</i>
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
    const show_modal = ref(false)
    const item_id = ref(-1)
    const inputs = ref(null)
    const isActive = ref(true)

    const toggle_modal = /*async*/ (status, iddd) => {
        //show_modal.value = status
        item_id.value = iddd
        /*const { data: inputssss, pending, error, refresh } = await useFetch(
            'http://127.0.0.1:8000/api/seccion_menu_input/inputs_modifica', {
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
                    console.log(response._data)
                    show_modal.value = status
                },
                onResponseError({ request, response, options }) {
                    // Handle the response errors
                }
            }
        )*/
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
                    console.log(response._data)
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
                    console.log(response._data)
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

    const { data: table_data, p, e, r } = await useFetch(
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
    )
</script>