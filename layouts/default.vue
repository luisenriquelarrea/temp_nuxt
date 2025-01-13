<template>
    <div>
        <SideNav
            @setStyle="setStyle" />
        <div class="w3-main my-main" ref="myMain">
            <slot />
        </div>
    </div>
</template>

<script setup lang="ts">
    var myMain: any = ref(null);

    const setStyle = (px: number) => {
        myMain.value.style.marginLeft = px+'px';
    }

    onMounted(async () => {
        await nextTick();
    });
</script>