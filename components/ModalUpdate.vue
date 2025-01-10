<template>
    <div class="modal is-active">
        <div class="modal-background"></div>
        <form class="modal-card" :onSubmit="performUpdate">
            <header class="modal-card-head">
                <p class="modal-card-title">Modifica registro</p>
                <button @click="closeModal" class="delete" aria-label="close"></button>
            </header>
            <section class="modal-card-body">
                <MessageBox 
                    v-if="showMessageBox"
                    :messageBody="messageBody" />
                <EncabezadoComponent
                    :seccionMenuId="attrs.seccionMenuId"
                    :seccionMenu="attrs.seccionMenu"
                    :recordId="attrs.recordId" />
                <div class="field" >
                    <div class="columns is-multiline">
                        <div class="column is-12" v-for="(input, index) in attrs.inputs" :key="index">
                            <InputText v-if="inputsText.includes(String(input.inputType))"
                                :key="input.inputName"
                                :inputData="input"
                                :text="attrs.record[input.inputName] === null ? '' : attrs.record[input.inputName]"
                                @setFormdata="setFormdata" />
                        </div>
                    </div>
                </div>
                <MessageBox 
                    v-if="showMessageBox"
                    :messageBody="messageBody" />
            </section>
            <footer class="modal-card-foot">
                <button 
                    type="submit" 
                    class="button is-fullwidth" 
                    :disabled="buttonDisabled">
                    Guardar cambios
                </button>
            </footer>
        </form>
    </div>
</template>

<script setup lang="ts">
    const {
        updateRecord
    } = useApi();
    const attrs: any = useAttrs()
    const showMessageBox = ref(false);
    const messageBody = ref({
        messageType: "is-success",
        message: "Éxito al modificar registro."
    });
    const buttonDisabled = ref(false);
    const inputsText = ['text', 'number', 'password', 'date', 'datetime-local'];
    var formdata: any = attrs.formdata;

    const emit = defineEmits(["setShowModal", "setTable"]);

    const closeModal = () => {
        emit("setShowModal");
    }

    const setFormdata = (obj: any) => {
        formdata = {
            ...formdata, 
            ...obj
        };
    }

    const performUpdate = (event: any) => {
        if(buttonDisabled.value)
            return;
        buttonDisabled.value = true;
        event.preventDefault();
        for (let [key, value] of Object.entries(formdata))
            attrs.record[key] = value;
        updateRecord(attrs.seccionMenu, attrs.recordId, attrs.record).then(response => {
            showMessageBox.value = true;
            emit("setTable");
        }).catch(error => console.error(error));
    }
</script>