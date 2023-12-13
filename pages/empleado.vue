<template>
    <table class="table is-bordered">
        <thead>
            <tr>
                <th v-for="(column, index) in array_column(table_properties, 'input_label')" 
                    :key="index"> {{column}}
                </th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="(item, index) in table_data" :key="index">
                <td v-for="(column, indexColumn) in array_column(table_properties, 'input_name')" 
                    :key="indexColumn">{{item[column]}}
                </td>
            </tr>
        </tbody>
    </table>
</template>

<script setup>
    const route = useRoute()
    const seccion_menu_id = route.query.seccion_menu_id
    const seccion_menu_desc = route.query.seccion_menu_desc

    const array_column = (array, column) => {
        return array.map(item => item[column]);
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