module.exports = {
    env : {
        browser : true,
        es2021: true,
        node : true,
    },
    extends : [
        //js 코드규칙 문법
        'eslint:recommended',
        //vue 코드규칙 문법
        'plugin:vue/vue3-strongly-recommended'
        
    ],
    parserOptions : {
        parser : 'babel-eslint'

    },
    rules : {
       'vue/multi-word-component-names': 'off'
    }

}