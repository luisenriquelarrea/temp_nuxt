<template>
    <div>
        <FormularioComponent v-if="documentIsReady"
            :key="key"
            :inputs="inputs"
            :formdata="formdata"
            :buttonDisabled="buttonDisabled"
            :buttonSize="3"
            @handleSubmit="handleSubmit" />
    </div>
</template>

<script setup lang="ts">
    const attrs: any = useAttrs();

    const { 
        getInputs
    } = useApi();

    const key = ref(0);
    const inputs: any = ref([]);
    const documentIsReady = ref(false);
    const buttonDisabled = ref(false);
    const formdata = ref({
        status: 1,
        userCreatedId: attrs.credentials.userId
    });

    const handleSubmit = () => {
        if(buttonDisabled.value)
            return;
        buttonDisabled.value = true;
        console.log(formdata);
    }

    onMounted(async () => {
        await nextTick();
        await getInputs(attrs.seccionMenuId, 'alta').then(response => {
            inputs.value = response;
            documentIsReady.value = true;
        }).catch(error => console.error(error));
    });
</script>