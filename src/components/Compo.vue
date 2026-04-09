<template>
    <div @click="log">{{ count }}</div>   
</template>

<script>
import { ref } from 'vue';

export default {
    setup() {
        let count = ref(0);
        function log() {
            count.value++;
            
            console.log(count.value);
        }
        return { count, log };

    }
}
</script>
