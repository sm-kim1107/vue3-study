<template>
    <h1>----Style Bind----</h1>
    <h1 @click="activated" v-bind:class="{ active: isActive }">hello( {{ isActive }})</h1>
   <h1 :style="{color : color , fontSize :  fontsize}" @click="changeStyle">hello</h1>
   <h1 :style="cssStyle">hello</h1>
   <h1 :style="[cssStyle, background]">hello</h1>
</template>

<script>

export default{
    data() {
        return {
            isActive : false,
            color : 'blue',
            fontsize : '16px',
            cssStyle : {
                color : 'green',
                fontSize : '30px'
            },
            background : {
                backgroundColor : 'yellow'
            }
        }
    },
    methods : {
        activated() {
            this.isActive = true
        },
        changeStyle () {
            this.color = "orange";
            this.fontsize = "50px";

        }
    }

    }
</script>

<style scoped>
 .active {
    color : red ; 
    font-weight :  bold;
 }
</style>