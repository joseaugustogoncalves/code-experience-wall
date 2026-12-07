import {createApp} from 'vue'
import {createRouter,createWebHashHistory} from 'vue-router'
import App from './App.vue'
import './style.css'
const Empty={template:'<div></div>'}
const router=createRouter({history:createWebHashHistory(),routes:[{path:'/',redirect:'/editor'},...['editor','wall','admin'].map(x=>({path:'/'+x,name:x,component:Empty}))]})
createApp(App).use(router).mount('#app')
