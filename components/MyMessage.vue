<template>
    <div>
        <article class="message" :class="{ 'is-success': is_success, 'is-danger': is_error }">
            <div class="message-header">
                <p>{{ header }}</p>
                <button class="delete" aria-label="delete" @click="close_m"></button>
            </div>
            <div class="message-body">
                {{ message }}
            </div>
        </article>
    </div>
</template>

<script setup>
    const attrs = useAttrs()
    const is_success = attrs.is_success
    const is_error = attrs.is_error
    const header = attrs.header
    const message = attrs.message
    const emit = defineEmits(['closeMyMessage'])

    const close_m = () => {
        emit('closeMyMessage')
    };
</script>