<template>
    <div class="ma-login">
        <div class="field">
            <p class="control has-icons-left has-icons-right">
                <input class="input" type="text" placeholder="Usuario" v-model="usern">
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
                <input class="input" type="password" placeholder="Password" v-model="passw">
                <span class="icon is-small is-left">
                    <i class="material-icons">lock</i>
                </span>
            </p>
        </div>
        <div class="field">
            <p class="control">
                <button class="button is-success is-fullwidth" @click="authen">Ingresar</button>
            </p>
        </div>
    </div>
</template>

<script setup>
    const usern = ref('')
    const passw = ref('')
    //const useAuth = useAuthStore()

    const authen = () => {
        if(usern.value.length > 0 && passw.value.length > 0){
            /*useAuth.authorize(usern.value, passw.value).then((data) => {
                if(useAuth.isAuthenticated !== null){
                    navigateTo('/books')
                }
            })*/
        }
    }
</script>

<style>
    @import url("~/assets/css/main.css");
    @import "https://cdn.jsdelivr.net/npm/bulma@0.9.4/css/bulma.min.css";
    @import "https://fonts.googleapis.com/icon?family=Material+Icons"
</style>