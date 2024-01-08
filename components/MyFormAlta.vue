<template>
    <div>
        <div class="columns is-multiline">
            <div class="column is-3" v-for="input in inputs" :key="input.id">
                <div class="field">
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
                        return
                    }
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