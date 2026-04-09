<template>
  <h1 @click="increase">
    {{ count }}
  </h1>
  <div v-if="count>4">
    4보다 큽니다.
  </div>
  <ul>
    <FruitComp
      v-for="fruit in fruits"
      :key="fruit"
      :name1="fruit"
    >
      {{ fruit }}
    </FruitComp>
  </ul>
</template>

<script>
import Fruit from './components/Fruit.vue'

export default ({
  components : {
    FruitComp : Fruit
  },
  data(){   // data : function(){
    return {
      count :  0,
      fruits : ["apple" , "banana" , "cherry"]
    }
  },
  methods: {
    increase() {
      this.count++;
    }
  }
})
</script>




<style>
  h1 {font-size :  50px; color : red}
  li {
    font-size :  40px; color : blue
  }
</style>