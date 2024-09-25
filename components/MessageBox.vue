<template>
    <div class="message" :class="[messageType]">
        <div class="message-body">
            {{ message }}
        </div>
    </div>
</template>

<script setup lang="ts">
    const attrs = useAttrs();
    const messageType = attrs.messageType;
    const message = attrs.message;
</script>