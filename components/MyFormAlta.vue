<template>
    <div></div>    
</template>

<script setup>
    const attrs = useAttrs()
    const seccion_menu_id = attrs.seccion_menu_id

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
                console.log(response._data)
            },
            onResponseError({ request, response, options }) {
                // Handle the response errors
            }
        }
    )
</script>