<template>
  <Fruits1></Fruits1>
  <Watch></Watch>
  <StyleBind></StyleBind>
  <Vif></Vif>
  <Vfor></Vfor>
  <Evt></Evt>
  <Evt1></Evt1>
  <KeyEvt></KeyEvt>
  <FormBinding></FormBinding>
  <Btn></Btn>
  <Btn color="red" text="SamSung"></Btn>
  <Btn1>Slot Text</Btn1>
  <Btn1><span style="color: white;">Slot Text</span></Btn1>
  <inherite  @click="log" class="heropy" style="color : blue;">상속상속</inherite>
  <compo></compo>
  <compo></compo>
</template>


<script>
import Fruits1 from './components/Fruit.vue'
import Watch from './components/Watch.vue'
import StyleBind from './components/StyleBind.vue'
import Vif from './components/Vif.vue' 
import Vfor from './components/Vfor.vue' 
import Evt from './components/Evt.vue' 
import Evt1 from './components/Evt1.vue' 
import KeyEvt from './components/KeyEvt.vue'
import FormBinding from './components/FormBinding.vue'
import Btn from './components/Btn.vue'
import Btn1 from './components/Btn1.vue'
import Inherite from './components/Inherite.vue'
import Compo from './components/Compo.vue'

export default{
  components : {
    Fruits1,
    Watch,StyleBind, Vif, Vfor, Evt, Evt1, KeyEvt ,FormBinding, Btn, Btn1, Inherite,
    Compo 
  },
  methods : {
    log(event) { //자식요소의 $event 객체를 인자로 받아 로그 출력
      console.log("App에서 clicked!!");
      console.log(event);
    } 
  }
}
</script>
