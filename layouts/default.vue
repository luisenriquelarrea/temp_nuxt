<template>
    <div class="columns">
        <div class="column is-one-quarter no-print">
            <navigation-comp :credentials="credentials" />
        </div>
        <div class="column">
            <slot />
        </div>
    </div>
</template>

<script setup lang="ts">
    const useAuth = useAuthenticationStore();
    const credentials = useAuth.credentials;
</script>