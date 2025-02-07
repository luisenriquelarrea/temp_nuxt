<template>
    <div>
        <nav class="pagination is-small" role="navigation" aria-label="pagination">
            <a href="#" class="pagination-previous">Anterior</a>
            <a href="#" class="pagination-next">Siguiente</a>
            <ul class="pagination-list">
                <li>
                    <a 
                        href="#" 
                        id="page1"
                        class="pagination-link is-current" 
                        aria-label="Goto page 1"
                        @click="handleChanges(1)"> 1 
                    </a>
                </li>
                <li>
                    <span class="pagination-ellipsis">&hellip;</span>
                </li>
                <li v-for="(page, index) in attrs.paginationButtons" :key="index">
                    <a 
                        href="#" 
                        :id="`page${page}`"
                        class="pagination-link" 
                        aria-label="Goto page"
                        @click="handleChanges(page)">
                        {{ page }}
                    </a>
                </li>
                <li>
                    <span class="pagination-ellipsis">&hellip;</span>
                </li>
                <li>
                    <a 
                        href="#" 
                        :id="`page${attrs.totalPages}`"
                        class="pagination-link" 
                        aria-label="Goto page"
                        @click="handleChanges(attrs.totalPages)">
                        {{ attrs.totalPages }}
                    </a>
                </li>
            </ul>
        </nav>
    </div>
</template>

<script setup lang="ts">
    const attrs: any = useAttrs();

    const emit = defineEmits([
        "setCurrentPage", 
        "setPaginationButtons", 
        "renderPaginationButtons", 
        "renderPaginationButtonsReverse",
        "setTable"
    ]);

    const handleChanges = (page: number) => {
        emit("setCurrentPage", page);
        const currentPageElemt = document.getElementById("page"+page);
        currentPageElemt!.className = currentPageElemt!.className.replace("is-current", "");
        const newPageElemt = document.getElementById("page"+page);
        newPageElemt!.className += " is-current";
        if(page === 1){
            emit("renderPaginationButtons", attrs.totalPages);
            emit("setPaginationButtons");
        }
        if(page === attrs.totalPages){
            emit("renderPaginationButtonsReverse", attrs.totalPages);
            emit("setPaginationButtons");
        }
        const offset = attrs.limit * (page - 1);
        emit("setTable", offset);
    }
</script>