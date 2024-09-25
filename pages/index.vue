<template>
    <div>
        <h1>Welcome to the homepage</h1>
    </div>
</template>

<script setup>
    const useAuth = useAuthenticationStore();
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
    @import "//cdn.datatables.net/1.13.7/css/jquery.dataTables.min.css";
</style>