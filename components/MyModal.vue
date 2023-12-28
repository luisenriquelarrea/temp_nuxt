<template>
    <div>
        <div class="modal" :class="{ 'is-active': isActive }">
                <div class="modal-background"></div>
                <div class="modal-card">
                    <header class="modal-card-head">
                        <p class="modal-card-title">Modifica registro</p>
                        <button class="delete" aria-label="close"></button>
                    </header>
                    <section class="modal-card-body">
                        <div class="field" v-for="inp in inputs" :key="inp.id">
                            <label class="label"> {{ inp.input_label }} </label>
                            <div class="control">
                                <input 
                                    v-model="formdata[inp.input_name]"
                                    class="input is-info" 
                                    :name="inp.input_name" 
                                    :type="inp.input_type" 
                                    :placeholder="inp.input_label" />
                            </div>
                        </div>
                    </section>
                    <footer class="modal-card-foot">
                        <button class="button is-fullwidth">Save changes</button>
                    </footer>
                </div>
        </div>
    </div><!-- root node -->
</template>

<script setup>
    const isActive = ref(true)
    const attrs = useAttrs()
    const item_id = attrs.item_id
    const seccion_menu_id = attrs.seccion_menu_id
    const formdata = ref({})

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
                },
                onResponseError({ request, response, options }) {
                    // Handle the response errors
                }
            }
    )
</script>