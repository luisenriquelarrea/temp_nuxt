<template>
    <div>
        <div class="no-print columns is-multiline">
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
        <div class="columns no-print">
            <div class="column is-1">
                <button class="button is-small" @click="filtrar_table_data">Filtrar</button>
            </div>
            <div class="column is-1">
                <button class="button is-small" @click="limpiar_inputs_filtro">Limpiar</button>
            </div>
        </div>
    </div>
</template>

<script setup>
    const attrs = useAttrs()
    const seccion_menu_id = attrs.seccion_menu_id
    const inputs_filtro = ref({})
    const filtrodata = ref({"seccion_menu_id":seccion_menu_id})
    const emit = defineEmits(['filterTable'])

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

    const limpiar_inputs_filtro = () => {
        filtrodata.value = {"seccion_menu_id":seccion_menu_id}
        emit('filterTable', filtrodata)
    }

    const filtrar_table_data = () => {
        emit('filterTable', filtrodata)
    };

    onMounted(async () => {
        await nextTick();
        await get_inputs_filtro().then(function(response){
            inputs_filtro.value = response.value
        })
    });
</script>