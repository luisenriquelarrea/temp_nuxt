<template>
    <div v-show="show_modal">
        <div class="modal" :class="{ 'is-active': isActive }">
            <div class="modal-background"></div>
            <div class="modal-card">
                <header class="modal-card-head">
                    <p class="modal-card-title">Modal title</p>
                    <button class="delete" @click="toggle_modal(false, -1)" aria-label="close"></button>
                </header>
                <section class="modal-card-body">
                    <div class="field" v-for="input in inputs" :key="input.id">
                        <label class="label"> {{ input.input_label }} </label>
                        <div class="control">
                            <input 
                                v-model="formdata[input.input_name]"
                                class="input is-info" 
                                :name="input.input_name" 
                                :type="input.input_type" 
                                :placeholder="input.input_label" />
                        </div>
                    </div>
                </section>
                <footer class="modal-card-foot">
                    <button class="button is-fullwidth">Save changes</button>
                </footer>
            </div>
        </div>
    </div><!-- show_modal -->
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
</template>

<script setup>
    const attrs = useAttrs()
    const seccion_menu_id = attrs.seccion_menu_id
    const seccion_menu_desc = attrs.seccion_menu_desc
    const show_modal = ref(false)
    const isActive = ref(true)
    const inputs = ref([])

    const toggle_modal = async (status, id) => {
        if(id === -1){
            show_modal.value = status
            return
        }
        const { data: inputs, pending, error, refresh } = await useFetch(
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
        )
    }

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