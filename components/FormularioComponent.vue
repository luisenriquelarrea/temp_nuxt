<template>
    <div>
        <form :onSubmit="handleSubmit">
            <div className="columns is-multiline">
                <div :class="`column is-${input.inputCols}`" v-for="(input, index) in attrs.inputs" :key="index">
                    <InputText v-if="inputsText.includes(String(input.inputType))"
                        :key="input.inputName"
                        :inputData="input"
                        text=""
                        @setFormdata="setFormdata" />
                </div>
            </div>
            <div :class="`column is-${attrs.buttonSize}`">
                <button
                    id="btnSiguiente"
                    type="submit" 
                    class="button is-fullwidth" 
                    :disabled="attrs.buttonDisabled">
                    {{
                        (attrs.btnLabel !== undefined) ? attrs.btnLabel : "Guardar"
                    }}
                </button>
            </div>
        </form>
    </div>
</template>

<script setup lang="ts">
    const attrs: any = useAttrs();

    const emit = defineEmits(["handleSubmit", "setFormdata"]);

    const inputsText = ['text', 'number', 'password', 'date', 'datetime-local'];

    const handleSubmit = (event: any) => {
        event.preventDefault();
        emit("handleSubmit");
    }

    const setFormdata = (obj: any) => {
        emit("setFormdata", obj);
    }
</script>