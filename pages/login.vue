<template>
    <div class="my-login">
        <Message-Box 
            v-show="showMessageBox"
            :messageType="messageType"
            :message="messageError" />
        <div class="field">
            <p class="control has-icons-left has-icons-right">
                <input class="input" type="text" placeholder="Username" v-model="username">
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
                <button class="button is-fullwidth" @click="handleSubmit">Log in</button>
            </p>
        </div>
    </div>
</template>

<script setup lang="ts">
    definePageMeta({
        layout: false,
    });
    
    const useAuth = useAuthenticationStore();
    
    const username = ref('');
    const password = ref('');
    const showMessageBox = ref(false);
    const messageType = "is-danger";
    const messageError = "Permission not granted.";

    const handleSubmit = () => {
        if(username.value.length > 0 && password.value.length > 0){
            useAuth.getCredenctials(username.value, password.value).then(response => {
                //console.log(response);
                /*if(typeof response.value.success !== 'undefined'){
                    console.log(response.value);
                    return;
                }
                useAuth.setCredentials(response.value)
                navigateTo('/')
                useAuth.authentication(username.value, password.value)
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
            }).catch(err => {
                showMessageBox.value = true;
                return Promise.reject(err)
            });
        }
    }
</script>