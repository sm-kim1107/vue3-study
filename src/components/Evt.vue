<template>
    <h1>----Event----</h1>
    
    <button @click="handler('hi' , $event)">Click 1</button>
    <button @click="handler1() , handler2()">Click 2</button>
    <h1>{{ count }}</h1>
    </template> 


<script>
export default {
    data() {
        return {
            count : 0
        }
    },
    methods : {
        handler(msg, evt) {
            console.log(msg);
            console.log(evt);
            this.count++;
        },
        handler1() {
            console.log("handler1");
        },
        handler2() {
            console.log("handler2");
        }
    }
}
</script>
