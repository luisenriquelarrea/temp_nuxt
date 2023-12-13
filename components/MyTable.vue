<template>
    <table>
        <thead>
            <tr>
                <th v-for="(column, index) in columns" :key="index"> {{column}}</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="(item, index) in items" :key="index">
                <td v-for="(column, indexColumn) in columns" :key="indexColumn">{{item[column]}}</td>
            </tr>
        </tbody>
    </table> 
</template>

<script setup>
    props['seccion_menu_id', 'seccion_menu_desc']
    const seccion_menu_id = props.seccion_menu_id
    const seccion_menu_desc = props.seccion_menu_desc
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