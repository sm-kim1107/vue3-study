<template>
    <h1>----V-for----  </h1>
    <button @click="handler">Toggle </button>
    <li v-for="(fruit, ind) in fruits" :key="fruit">
        {{ fruit }} - {{ ind }}
    </li>

      <li v-for="f in nFruits" :key="f.name">
        {{ f.name }} -{{ f.id }}
    </li>
</template>

<script>
import shortid from 'shortid';

export default {
    data() {
        return {
            fruits : ["apple" , "banana" , "cherry"]
        }
    },
    computed : {
        nFruits() {
            return this.fruits.map(fruit => {
                  return {
                    id : shortid.generate() ,  //ind,
                    name : fruit
                  }

            })
        }
    },

    methods : {
        handler() {
            this.fruits.push("grape");
        }
    }
}
</script>
