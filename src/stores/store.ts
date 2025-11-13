
import {ref} from 'vue'
import {defineStore} from 'pinia'
import type { RouteRecordRaw } from 'vue-router'
// 先定义接口
interface menuItem {
  name:string,
  path:string,
  component:string
  meta:Record<string,any>

}
function init() {
  return {
    isCollapse:false,
    menuList:[] as menuItem[],
    token:'',
    routerList:[] as RouteRecordRaw[]
  }
}

export const userCounterStore = defineStore('allData',()=>{
  const state = ref(init())
  const saved = localStorage.getItem('allData')
  if(saved) {
    state.value = JSON.parse(saved)
  }
  function savedState() {
    localStorage.setItem('allData',JSON.stringify(state.value))
  }
  
  function updateMenuList(val:menuItem[]) {
    state.value.menuList = val
    savedState()
  }
  function addMenu(router:any) {
    const modules = import.meta.glob('../components/**/*.vue')
    state.value.menuList.forEach((item)=>{
      const url = `../components/${item.component}.vue`
      const route:any = 
       {
        path:item.path,
        name:item.name,
        meta:item.meta,
        component:modules[url]
       }
      router.addRoute('main',route)
      state.value.routerList.push(route)
    
    })
   
  }
  function clean(router:any) {
    state.value.routerList.forEach((item)=>{
      router.removeRoute(item.name)
    })
    state.value.menuList = []
    state.value.routerList = []
    savedState()
    
  }
  return {state,updateMenuList,addMenu,clean,savedState}
})

