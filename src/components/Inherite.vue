<template>
    <div type="button" 
    :style="{ 'background-color': color}">
   <slot></slot>
    </div>

    <h1 :class="$attrs.class" :style="$attrs.style" @click="$emit('click', $event)">111</h1>
    <!--  inheritAttrs : false  
      부모 요소에서 전달된 속성들을 자식 요소에 자동으로 상속하지 않도록 설정 후 div 태그가 아닌
      h1 태그에 적용토록 하기 위해 
      $attrs를 사용하여 부모 요소에서 전달된 속성들을 자식 요소에 적용 
      :class="$attrs.class" :style="$attrs.style" ==> v-bind="$attrs" 로 대체 가능 -->
      <!-- 
      #emits : ['click'] 의 인자로 $event 를 전달하면 부모 요소에서 호출한 click 이벤트의 log함수의 인자로 $event 객체가 전달됨
      $event 객체는 이벤트가 발생한 요소에 대한 정보를 담고 있으며, 이벤트 핸들러에서 이벤트 객체를 사용할 수 있도록 설정
      -->
    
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
    },
    inheritAttrs : false,  // 부모 요소에서 전달된 속성들을 자식 요소에 자동으로 상속하지 않도록 설정
    emits : ['click']  // app.vue 에서 @click 이벤트를 받아 자식요소 중 실행할 엘리먼트를 설정 부모 요소에서 전달된 이벤트를 자식 요소에서 사용할 수 있도록 설정
}
</script>