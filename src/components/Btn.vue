<template>
    <div type="button" 
    :style="{ 'background-color': color}">
    {{ text}}
    </div>
    
</template>


<script>
export default {
    data() {
        return {
            msg : "hello world"
        }
    },
    methods : {
        clickHandler() {
            alert("clicked!!")
        }
    },
    props :{
        color : {
            type : String,
            default : 'gray'
        },
        text : {
            type : String,
            default : 'Apple'
        }
    }
}
</script>