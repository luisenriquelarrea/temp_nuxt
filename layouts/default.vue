<template>
    <div class="columns">
        <div class="column is-one-quarter no-print">
            <SideNav :credentials="credentials" />
        </div>
        <div class="column">
            <slot />
        </div>
    </div>
</template>

<script setup lang="ts">
    const useAuth = useAuthenticationStore();
    const credentials = useAuth.credentials;
    if(credentials === null)
        navigateTo('/');
</script>