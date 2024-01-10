<template>
    
</template>

<script setup>
    const useAuth = useAuthStore()
    if(useAuth.isAuthenticated !== null){
        navigateTo('/dashboard')
    }
    else{
        navigateTo('/login')
    }
</script>

<style>
    @import url("~/assets/css/main.scss");
    @import "https://cdn.jsdelivr.net/npm/bulma@0.9.4/css/bulma.min.css";
    @import "https://fonts.googleapis.com/icon?family=Material+Icons";
    @import "https://unpkg.com/vue3-easy-data-table/dist/style.css";
</style>