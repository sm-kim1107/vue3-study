<template>
    <h1>----V-if----</h1>
    <button @click="handler">Toggle</button>
    <h1 v-if="istrue">true입니다.</h1> 
    <h1 v-else-if="count > 3">false입니다.</h1>
    <h1 v-else>둘 다 아닙니다.</h1> 

    <template v-if="istrue">
        <h1>11</h1>
        <h1>22</h1>
        <h1>33</h1>
        <h1>44</h1>
    </template>
</template>

<script>

export default {
    data() {
        return {
            istrue : true,
            count : 0
        }
    },
    methods : {
        handler() {
            this.istrue  = !this.istrue;
            this.count++;
        }
    }
}

</script>

<style scoped>

</style>
