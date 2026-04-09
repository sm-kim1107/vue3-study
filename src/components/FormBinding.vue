<template>
    <input type="text" :value="msg" @input="handler">
    <input type="text" :value="msg" @input="msg = $event.target.value">
    <input type="text" v-model="msg"> 
    <!-- v-model : 양방향 바인딩을 제공하여, input 요소의 value 속성과 msg 데이터 속성을 자동으로 동기화
                한글의 경우 문제 발생 -->

    <input type="checkbox" v-model="checked">111
    <h1>{{ msg }}</h1>
    <p>CHECKBOX Checked: {{ checked }}</p>

    <h1>------ v-Model 수식어 -----</h1>

     <input type="text"   v-model.lazy="modelmsg">
</template>

<script>
export default {
    data() {
        return {
            msg  : "hello world",
            modelmsg  : "hello V-Model",
            checked : false
        }
    },
    methods : {
        handler(event) {
            this.msg = event.target.value;
        }
    }
    
}
</script>