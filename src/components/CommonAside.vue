<template>
  <el-aside class="aside">
        <el-menu
        active-text-color="#ffd04b"
        background-color="#545c64"
        text-color="#fff"
        :collapse="isCollapse"
         router
       
        
        >
          <el-menu-item 
          v-for="item in list"
          :key="item.path"
          :index ='item.path'
          
          >
          <el-icon><component :is="item.meta.icon"></component></el-icon>
            <span>{{ item.meta.title }}</span>
          </el-menu-item>
         
            
        </el-menu>
  </el-aside>
</template>

<script setup lang="ts">
import {userCounterStore} from '@/stores/store'
const store = userCounterStore()
import { computed,onMounted,ref } from 'vue';
import { useRouter } from 'vue-router';
import { useRoute } from 'vue-router';
import { getCurrentInstance } from 'vue';
const {proxy}:any = getCurrentInstance()
const router = useRouter()
const route = useRoute()
// const list = router.getRoutes().filter((arr)=>{return arr.meta.isShow})
// 请求接口
const list = ref<any[]>([])
const getMenuList = async()=>{
  const res = await proxy.$api.getMenu()
  list.value = res.data
  
}
onMounted(()=>{getMenuList()})
console.log(route.path);












const isCollapse = computed(()=>store.state.isCollapse)

</script>

<style scoped lang="scss">
.aside {
  height: 100vh; //或者100%
  .el-menu {
  height: 100%;
}
}

</style>