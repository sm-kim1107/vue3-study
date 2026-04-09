<template>
    <h1>----Watch----</h1>
    <h1 @click="changeMessage">{{ msg }}</h1>
    <h1>{{ reversedMsg }} </h1>
</template>

<script>
export default {

    data() {
        return{
            msg : "hello"
        }
       
    },
   
    computed : {
        reversedMsg(){
            return this.msg.split('').reverse().join('');
        }
    },
    watch : {  // msg와 reversedMsg가 변경될 때마다 실행되는 함수
        msg() {
            console.log("msg changed");
             this.msg  = "good";
        },
        reversedMsg(){
            console.log("reversedMsg changed");
        }
    },
    methods : {
        changeMessage() {
            this.msg  = "good"
        }
    }
}
</script>
