<template>
    <input type="text" @keydown.enter="handler" placeholder="Press Enter">


</template>

<script>
export default {
    methods : {
        handler() {
            console.log("Enter key pressed");
        }
    }
}
</script>
