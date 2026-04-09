<template>
  <li>{{ name1 }}?!</li>

  <section v-if="hasFruits" >
      <ul>
         <li v-for="fruit in fruits" :key="fruit">
          {{ fruit }}
         </li>
      </ul>
      
  </section>
  <section>
      <h1>reversed fruits</h1>
      <ul>
          <li v-for="fruit in reversFruits" :key="fruit">
              {{ fruit }}
          </li>
      </ul>
  </section>
  
  <h1 :style="msgstyle">1{{ msg.split('').reverse().join('') }}</h1>
  <h1 :style="msgstyle">2{{ reverseMsg() }}</h1>
  <h1 :style="msgstyle">3{{ reversedMsg }}</h1>

 <button @click="add">Add Exclamation Mark</button>

</template>

<script>

export default {
   data() {
        return {
          fruits : ["apple", "banana", "cherry"],
          msg : "hello computed",
          msgstyle : "color:red"
        }   
  },
  methods : {
      reverseMsg() {
         return this.msg.split('').reverse().join('');
      }, 
      add() {
         this.reversedMsg += "!?";
        // this.msg +="??!!"
      }
   
  },
  computed : {
      hasFruits(){
         return this.fruits.length > 0 
      },
      reversFruits(){
         return this.fruits.map(fruit => {
           return fruit.split('').reverse().join('');
         })
      },
      // reversedMsg(){  //getter
      //    return this.msg.split('').reverse().join('');
      // }
      reversedMsg :{
         get() {
            return this.msg.split('').reverse().join('');
         },
         set(newValue) {
            this.msg = newValue;
         }
      }

  },
   props : {
      name1 : {
         type :String,
         default : ''
      }
   }
}
</script>                   

<style scoped>
    h1 {color : rgb(221, 139, 31) !important}
</style>