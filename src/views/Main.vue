<script setup lang="ts">
import CommonAside from '@/components/CommonAside.vue';
import CommonHeader from '@/components/CommonHeader.vue';
import {userCounterStore} from '@/stores/store'
const store = userCounterStore()
</script>

<template>
  <div class="container">
    <el-container>
      <!-- 折叠面板宽度动态设计 -->
      <el-aside :width="store.state.isCollapse ? '64px' : '200px'"><CommonAside/></el-aside>
      <el-container>
        <el-header><CommonHeader/></el-header>
        <el-main><router-view></router-view></el-main>
      </el-container>
    </el-container>
  </div>


</template>



<style>
.el-header {
  --el-header-padding: 0; 
}
.el-main {
    --el-main-padding: 0;
}
</style>