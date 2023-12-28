<template>
    <div>
    <div class="modala" :class="{ 'is-active': isActive }">
            <div class="modal-backgrounda"></div>
            <div class="modal-carda">
                <header class="modal-card-heada">
                    <p class="modal-card-titlea">Modal title</p>
                    <!--<button class="delete" @click="toggle_modal(false, -1)" aria-label="close"></button>-->
                </header>
                <section class="modal-card-bodya">
                    <!--<div class="field" v-for="inp in inputssss" :key="inp.id">
                        <label class="label"> {{ inp.input_label }} </label>
                        <div class="control">
                            <input 
                                v-model="formdata[inp.input_name]"
                                class="input is-info" 
                                :name="inp.input_name" 
                                :type="inp.input_type" 
                                :placeholder="inp.input_label" />
                        </div>
                    </div>-->
                    <b>Key {{ item_id }}</b>
                </section>
                <footer class="modal-card-foota">
                    <button class="button is-fullwidth">Save changes</button>
                </footer>
            </div>
    </div>
    </div><!-- root node -->
</template>

<script setup>
    const isActive = ref(true)
    const attrs = useAttrs()
    const item_id = attrs.keyabc
    console.log(item_id)
</script>