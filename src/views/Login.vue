<template>
  <div class="login-box">
    <el-form
    ref="ruleFormRef"
    style="max-width: 600px"
    :model="ruleForm"
    :rules="rules"
    label-width="auto"
  
  >
    <el-form-item label="账号" prop="username">
        <el-input v-model="ruleForm.username" placeholder="请输入账号" />
    </el-form-item>

    <el-form-item label="密码" prop="password">
        <el-input v-model="ruleForm.password" placeholder="请输入密码" type="password"/>
    </el-form-item>

    <div class="login-button">
        <el-button type="primary" @click="submitForm()">登录</el-button>
        <el-button @click="resetForm(ruleFormRef)">重置</el-button>
    </div>
  </el-form>
  </div>
</template>

<script setup lang="ts" >
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { getCurrentInstance} from 'vue'
import type {RuleForm} from '../type/login'
import {rules} from '../schemas/loginRule'
import type { FormInstance} from 'element-plus'
import {reactive, ref } from 'vue'
import {userCounterStore} from '@/stores/store'
const store = userCounterStore()
const router = useRouter()
const {proxy}:any = getCurrentInstance()
const ruleFormRef = ref<FormInstance>()
const ruleForm = reactive<RuleForm>({
    username:'',
    password:''

})
const submitForm = async()=>{
    if(!ruleFormRef.value) return
    try {
        await ruleFormRef.value.validate()
        const res = await proxy.$api.getUser(ruleForm)
        const res2 = await proxy.$api.getMenu()
        if(res.code === 200) {
            ElMessage({
                message:'登录成功！',
                type:'success'
            })

            store.updateMenuList(res2.data)
            
            store.addMenu(router)
            console.log(router.getRoutes(),'0000');
            
            router.push('/good')
        }
        else {
            ElMessage({
                message:'账号或密码错误！',
                type:'warning'
            })
        }
       }
    catch(error) {
        ElMessage({
            message:'表单验证失败或账号密码错误!',
            type:'warning'
        })
        console.log(error);
        
        
    }
}
const resetForm = (formEl:FormInstance | undefined)=>{
    if(!formEl) return
    formEl.resetFields()
    
}

</script>

<style scoped lang="scss">
.login-box {
    display: flex;
    justify-content: center;
    align-items: center;
    height:100% ;
    background-image: url('../assets/login-bg.png');
    // background-repeat: no-repeat;
    // background-position:center ;

    .el-form {
        width: 20%;
        background-color: white;
        border-radius: 10%;
        padding: 60px;
        padding-top: 80px;

        .el-form-item {
            margin-bottom: 40px;
        }
        .login-button {
            display: flex;
            justify-content: center;
            padding-top: 10px;
        }
    }
}
</style>