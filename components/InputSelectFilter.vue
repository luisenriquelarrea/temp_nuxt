<template>
    <div>
        <div className="field">
            <label className="label is-small"> {{ input.inputLabel }} </label>
            <div className="control">
                <div className="select is-info is-small is-fullwidth">
                    <select v-if="documentIsReady"
                        :value="defaultValue"
                        :name="input.inputName"
                        @change="handleChange">
                        <option value="">{{ input.inputLabel }}</option>
                        <option v-for="(option, index) in options" :key="index"
                            :value="option.id" >
                            {{ option[input.selectColumnas] }}
                        </option>
                    </select>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
    const attrs: any = useAttrs();

    const { 
        getSeccionMenuListFiltered
    } = useApi();

    const input = attrs.inputData;
    const defaultValue = ref(attrs.defaultValue);
    const documentIsReady = ref(false);

    var options: any = [];
    const filters = {
        offset: 0,
        limit: 1000
    };

    const emit = defineEmits(["setFilterdata"]);

    const handleChange = (event: any) => {
        let name = event.target.name;
        const value = event.target.value;
        let attr = "id";
        if(name.includes(".")){
            const params = name.split(".");
            name = params[0];
            attr = params[1];
        }
        defaultValue.value = value;
        emit("setFilterdata", { [name]: {[attr]:value} });
    }

    onMounted(async () => {
        await nextTick();
        await getSeccionMenuListFiltered(input.urlGet, filters).then(response => {
            options = response;
            documentIsReady.value = true;
        });
    });
</script>