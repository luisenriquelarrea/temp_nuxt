<template>
    <div class="my-login">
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
                <button class="button is-fullwidth" @click="authen">Ingresar</button>
            </p>
        </div>
    </div>
</template>

<script setup>
    definePageMeta({
        layout: false,
    });
    const usern = ref('')
    const passw = ref('')
    const useAuth = useAuthStore()

    const authen = () => {
        if(usern.value.length > 0 && passw.value.length > 0){
            useAuth.authorize(usern.value, passw.value).then((response) => {
                if(typeof response.value.success !== 'undefined'){
                    console.log(response.value)
                    return
                }
                useAuth.set_authorized(response.value)
                navigateTo('/dashboard')
            })
        }
    }
</script>