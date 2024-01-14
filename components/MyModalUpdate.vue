<template>
    <div>
        <div class="modal" :class="{ 'is-active': isActive }">
            <div class="modal-background"></div>
            <div class="modal-card">
                <header class="modal-card-head">
                    <p class="modal-card-title">Modifica registro</p>
                    <button class="delete" aria-label="close" @click="toggle_active"></button>
                </header>
                <section class="modal-card-body">
                    <my-message 
                        v-if="is_success || is_error"
                        :is_success="is_success"
                        :is_error="is_error"
                        :header="txt_header"
                        :message="txt_message" />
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
                    <button class="button is-fullwidth" @click="modifica">Guardar cambios</button>
                </footer>
            </div>
        </div>
    </div><!-- root node -->
</template>

<script setup>
    const attrs = useAttrs()
    const isActive = ref(attrs.isActive)
    const item_id = attrs.item_id
    const seccion_menu_id = attrs.seccion_menu_id
    const seccion_menu_desc = attrs.seccion_menu_desc
    const formdata = ref({})
    const is_success = ref(null)
    const is_error = ref(null)
    const txt_header = ref(null)
    const txt_message = ref(null)
    const emit = defineEmits(['refreshTable', 'showMessage'])

    const array_column = (array, column) => {
        return array.map(item => item[column]);
    };

    const toggle_active = () => {
        isActive.value = !isActive.value
    };

    const modifica = async () => {
        const { data: response, pending, error, refresh } = await useFetch(
            'http://127.0.0.1:8000/api/'+seccion_menu_desc+'/'+item_id, {
                method: 'PUT',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formdata.value),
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
                    if(!response.ok || typeof response._data.success !== 'undefined'){
                        console.log(response._data)
                        is_success.value = false
                        is_error.value = true
                        txt_header.value = 'Error'
                        txt_message.value = 'Ocurrió un error al guardar registro.'
                        return
                    }
                    toggle_active()
                    emit('refreshTable')
                    emit('showMessage', 'Éxito', 'Éxito al modificar registro.', true)
                },
                onResponseError({ request, response, options }) {
                    // Handle the response errors
                }
            }
        )
    };

    const { data: registro, p, e, r } = await useFetch(
        'http://127.0.0.1:8000/api/'+seccion_menu_desc+'/'+item_id, {
            method: 'GET',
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
                //console.log(response._data)
            },
            onResponseError({ request, response, options }) {
                // Handle the response errors
            }
        }
    )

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
                // Process the response data
                array_column(response._data, 'input_name').forEach(key => {
                    formdata.value[key] = registro.value[key]
                })
            },
            onResponseError({ request, response, options }) {
                // Handle the response errors
            }
        }
    )
</script>