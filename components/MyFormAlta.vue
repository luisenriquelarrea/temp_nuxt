<template>
    <div>
        <my-message 
            v-if="is_success || is_error"
            :is_success="is_success"
            :is_error="is_error"
            :header="txt_header"
            :message="txt_message"
            @closeMyMessage="close_message"/>
        <div class="columns is-multiline">
            <div class="column is-3" v-for="input in inputs" :key="input.id">
                <div class="field">
                    <label class="label"> 
                        {{ input.input_label }} 
                        <span v-if="input.input_required" class="input-required">*</span>
                    </label>
                    <div class="control">
                        <input 
                            v-model="formdata[input.input_name]"
                            class="input is-info" 
                            :name="input.input_name" 
                            :type="input.input_type" 
                            :placeholder="input.input_label" />
                    </div>
                </div>
            </div>
        </div>
        <div class="column is-3">
            <button class="button" @click="guardar">Guardar</button>
        </div>
    </div><!-- root node -->
</template>

<script setup>
    const attrs = useAttrs()
    const seccion_menu_id = attrs.seccion_menu_id
    const seccion_menu_desc = attrs.seccion_menu_desc
    const formdata = ref({})
    const is_success = ref(null)
    const is_error = ref(null)
    const txt_header = ref(null)
    const txt_message = ref(null)

    const close_message = () => {
        txt_header.value = null
        txt_message.value = null
        is_success.value = null
        is_error.value = null
    };

    const guardar = async () => {
        const { data: response, pending, error, refresh } = await useFetch(
            'http://127.0.0.1:8000/api/'+seccion_menu_desc+'/store', {
                method: 'POST',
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
                    if(response._data.success === false){
                        console.log(response._data)
                        is_success.value = false
                        is_error.value = true
                        txt_header.value = 'Error'
                        txt_message.value = 'Ocurrió un error al guardar registro.'
                        return
                    }
                    is_success.value = true
                    is_error.value = false
                    txt_header.value = 'Éxito'
                    txt_message.value = 'Éxito al guardar registro.'
                    formdata.value = {}
                },
                onResponseError({ request, response, options }) {
                    // Handle the response errors
                }
            }
        )
    }

    const { data: inputs, pending, error, refresh } = await useFetch(
        'http://127.0.0.1:8000/api/seccion_menu_input/inputs', {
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
</script>