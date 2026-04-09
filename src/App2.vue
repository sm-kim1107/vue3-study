<template>
  <h1>
    {{ count }}
  </h1>
  <h1 @[event]="add"> 
     {{ msg }}
  </h1>
   <h1 v-html="mhtml">
  </h1>
  <h1>
      {{ mhtml }}
  </h1>
  <h1 v-bind:class="bindmsg">
   {{ bindmsg }}
  </h1>
    <h1 :[attr]="bindmsg">
   {{ bindmsg }}
  </h1>

</template>

<script>

export default {

  data () {
    return {
      count : 2,
      msg : "hello world",
      mhtml : "<div style='color:red'>hello</div>",
      bindmsg :"active",
      attr : "class",
      event : "click" 
    }
  }
  ,methods : {
    add() {
      this.msg += "!";
    }
  }
  ,beforeCreate(){
    console.log("beforeCreate func", this.count); //this.count undefined 표기
  }

  ,created(){
    console.log("created func" , this.count); //2 표기
  }
  ,beforeMount(){
    console.log("beforeMount func");
     console.log(document.querySelector("h1")); //null 표기
  }
  ,mounted(){
    console.log("mounted func");
    console.log(document.querySelector("h1")); //<h1> {{ count }}</h1> 표기
  }
}

</script>


<style>
.active {
  color:royalblue;
  font-size : 100px;
}
</style>