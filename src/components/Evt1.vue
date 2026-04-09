<template>
    <h1>----Event1----</h1>
    
    <a href="https://www.naver.com" 
        target="_blank"
        @click.prevent="handler">Naver
    </a>
    <a href="https://www.daum.com" 
        target="_blank"
        @click.once="handler">Daum
    </a>
     <a href="https://www.nate.com" 
        target="_blank"
        @click.prevent.once="handler">Nate
    </a>

    
     <div class="parent" @wheel.passive="handlerParent">
        <!-- 
        @wheel.passive  : 휠 이벤트에 대한 기본 동작을 방지하지 않고, 이벤트 핸들러가 실행되도록 함
        즉, 사용자가 마우스 휠을 굴릴 때 페이지가 스크롤되는 기본 동작은 그대로 유지되면서, "Parent clicked"가 콘솔에 출력됨
        만약 @wheel.prevent를 사용한다면, 사용자가 마우스 휠을 굴릴 때 페이지가 스크롤되는 기본 동작이 방지되고, "Parent clicked"가 콘솔에 출력됨
        따라서, @wheel.passive를 사용하면 페이지 스크롤이 정상적으로 작동하면서 이벤트 핸들러가 실행되고, @wheel.prevent를 사용하면 페이지 스크롤이 방지되고 이벤트 핸들러가 실행됨 
         -->
        <!-- <div class="parent" @click.self="handlerParent"> -->
         <!-- @click.capture : 이벤트 캡처링을 사용하여 부모 요소의 클릭 이벤트 핸들러가 자식 요소의 클릭 이벤트 핸들러보다 먼저 실행되도록 함
         //即, 부모 요소에서 클릭 이벤트가 발생하면 먼저 "Parent clicked"가 콘솔에 출력되고, 그 다음에 자식 요소에서 클릭 이벤트가 발생하면 "Child clicked"가 출력됨
         // 따라서, "Parent clicked"가 먼저 콘솔에 출력되고 그 다음에 "Child clicked"가 출력됨
         // 만약 @click.capture를 사용하지 않고 일반적인 @click을 사용한다면, 자식 요소에서 클릭 이벤트가 발생하면 먼저 "Child clicked"가 콘솔에 출력되고 그 다음에 부모 요소에서 클릭 이벤트가 발생하여 "Parent clicked"가 출력됨
         // 따라서, "Child clicked"가 먼저 콘솔에 출력되고 그 다음에 "Parent clicked"가 출력됨
         // @click.capture를 사용하면 이벤트 캡처링 단계에서 부모 요소의 클릭 이벤트 핸들러가 실행되고, @click을 사용하면 이벤트 버블링 단계에서 부모 요소의 클릭 이벤트 핸들러가 실행됨
         // 이벤트 캡처링과 이벤트 버블링은 이벤트가 발생했을 때    
            
         // @click.self : 이벤트가 발생한 요소가 자신일 때만 이벤트 핸들러가 실행되도록 함
         // 즉, 부모 요소에서 클릭 이벤트가 발생해도 자식 요소에서 클릭 이벤트가 발생해도 부모 요소의 클릭 이벤트 핸들러는 실행되지 않음
         // 따라서, "Parent clicked"는 콘솔에 출력되지 않고, "Child clicked"만 콘솔에 출력됨
         // 만약 @click.self를 사용하지 않고 일반적인 @click을 사용한다면, 부모 요소에서 클릭 이벤트가 발생하면 "Parent clicked"가 콘솔에 출력되고, 자식 요소에서 클릭 이벤트가 발생하면 "Child clicked"가 콘솔에 출력됨
         // 따라서, "Parent clicked"와 "Child clicked"가 모두 콘솔에 출력됨
         // @click.self를 사용하면 이벤트가 발생한 요소가 자신일 때만 이벤트    핸들러가 실행되고, @click을 사용하면 이벤트가 발생한 요소와 상관없이 이벤트 핸들러가 실행됨
         // @click.stop : 이벤트 버블링을 막아 부모 요소로의 이벤트 전파를 방지
         // 즉, 부모 요소에서 클릭 이벤트가 발생해도 자식 요소에서 클릭 이벤트가 발생해도 부모 요소의 클릭 이벤트 핸들러는 실행되지 않음
         // 따라서, "Parent clicked"는 콘솔에 출력되지 않고, "Child clicked "만 콘솔에 출력됨           
         -->    
        Parent
        <div class="child" @click="handlerChild">
            Child
        </div>
         <!-- <div class="child" @click.stop="handlerChild">
             // @click.stop : 이벤트 버블링을 막아 부모 요소로의 이벤트 전파를 방지
             // 즉, 자식 요소에서 클릭 이벤트가 발생해도 부모 요소의 클릭 이벤트 핸들러는 실행되지 않음
             // 따라서, "Child clicked"만 콘솔에 출력되고 "Parent clicked"는 출력되지 않음
            Child
        </div> -->
    </div>
    </template> 


<script>
export default {
    data() {
        return {
            count : 0
        }
    },
    methods : {
        handler() {
           // evt.preventDefault();  // a태그의 기본 동작인 페이지 이동을 막음
            console.log("naver");
           
        },
        handlerParent() {
            console.log("Parent clicked");
        },
        handlerChild() {
            console.log("Child clicked");
        }
    
    }
}
</script>


<style scoped>
.parent {
    width : 300px;
    height : 300px;
    background-color : lightblue;
    display : flex;
    /* justify-content : center; */
    align-items : center;
    overflow : auto;
    .child {
        width : 150px;
        height : 1000px;
        background-color : lightcoral;
        display : flex;
        justify-content : center;
        align-items : center;
    }
}
</style>