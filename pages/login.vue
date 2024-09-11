<template>
    <div class="my-login">
        <div class="field">
            <p class="control has-icons-left has-icons-right">
                <input class="input" type="text" placeholder="Usuario" v-model="username">
                <span class="icon is-small is-left">
                    <i class="material-icons">person</i>
                </span>
                <span class="icon is-small is-right">
                    <i class="material-icons">check</i>
                </span>
            </p>
        </div>
        <div class="field">
            <p class="control has-icons-left">
                <input class="input" type="password" placeholder="Password" v-model="password">
                <span class="icon is-small is-left">
                    <i class="material-icons">lock</i>
                </span>
            </p>
        </div>
        <div class="field">
            <p class="control">
                <button class="button is-fullwidth" @click="authentication">Ingresar</button>
            </p>
        </div>
    </div>
</template>

<script setup lang="ts">
    definePageMeta({
        layout: false,
    });
    const username = ref('');
    const password = ref('');
    const useAuth = useAuthStore();

    const authentication = () => {
        if(username.value.length > 0 && password.value.length > 0){
            useAuth.auth(username.value, password.value);
            /*useAuth.authentication(username.value, password.value)
            .then(response => {
                console.log(response);
                //console.log(response);
                /*if(typeof response.value.success !== 'undefined'){
                    console.log(response.value);
                    return;
                }
                useAuth.setCredentials(response.value)
                navigateTo('/')
            })*/
        }
    }
</script>