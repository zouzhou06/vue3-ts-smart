<template>
    <el-header>
        <el-button class="col-button" @click="handlebutton">
            <el-icon><Menu /></el-icon>
        </el-button>
        <div class="l-header">
            <img src="@/assets/heart.png" alt="爱心">
        </div>
        <div class="m-header">
            <h2>后台管理系统</h2>
        </div>
        <div class="r-header">
            <el-button type="danger" @click="loginOut">退出登录</el-button>
        </div>
    </el-header>
    
</template>

<script setup lang="ts">
import {userCounterStore} from '@/stores/store'
import { useRouter } from 'vue-router'
const router = useRouter()
const store = userCounterStore()
const handlebutton = ()=>{
    store.state.isCollapse = !store.state.isCollapse
}
const loginOut = ()=>{
    store.clean(router)
    router.push('/login')
}
</script>

<style lang="scss" scoped>
.el-header {
    position: relative;
    background-color: rgb(61, 191, 150);
    display: flex;
    justify-content: space-around;
    align-items: center;
    width: 100%;
    height: 100%;

   

    .col-button {
        position: absolute;
        left: 0;
        top: 0;
    }
    .l-header img {
        width: 60px;
        height: 60px;
    }
    h2 {
        color: white;
    }
    

    
    
}



</style>