<template>
    <div class="goods-box">
        <div class="goods-table">
            <div class="search-box">
            <el-form inline="true" v-model="searchForm">
                <el-form-item label="标题">
                    <el-input placeholder="请输入搜索的商品名称"  v-model="searchForm.title"></el-input>
                </el-form-item>
                <el-form-item label="描述">
                    <el-input placeholder="请输入搜索的商品描述" v-model="searchForm.description"></el-input>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleSearch">搜索</el-button>
                </el-form-item>
                
            </el-form>
        </div>

        <div class="table-box">
            <el-table :data="pageData" border style="width: 100%">
            <el-table-column prop="id" label="编号" width="180" />
            <el-table-column prop="title" label="标题" width="180" />
            <el-table-column prop="description" label="描述" />
            <el-table-column prop="price" label="价格" />
        </el-table>

        <el-pagination 
        background 
        layout="prev, pager, next" 
        :total="tableData.length" 
        :current-page="currentPage"
        :page-size = "pageSize"
        @current-change="handleChange"
      
        />
        </div>
        </div>
    </div>
</template>

<script setup lang="ts">
interface GoodsItem {
    id:number;
    title:string,
    description:string,
    price:string,
    userId:number
}
import {ref,getCurrentInstance, onMounted, computed} from 'vue'
import { useRouter } from 'vue-router';
const router = useRouter()
const {proxy}:any = getCurrentInstance()
const currentPage = ref(1)
const pageSize = ref(10)
const tableData = ref<GoodsItem[]>([])

console.log(tableData);
const getTableData = async()=>{
    const res =await proxy.$api.getList()
    tableData.value = res.data
   
}
onMounted(()=>{getTableData()})
const pageData = computed(()=>{
    const start = (currentPage.value -1)*pageSize.value
    const end = start +pageSize.value
    return tableData.value.slice(start,end)
})
const handleChange = (val: number)=>{
    currentPage.value = val
}
const searchForm = ref({
    title:'',
    description:''
})
const handleSearch = ()=>{
    const {title,description} = searchForm.value
    tableData.value = copyData.value.filter((item)=>{
        const inputTitle = title ? item.title.includes(title) :false
        const inputDescription = description ? item.description.includes(description) :false
        return inputTitle || inputDescription
    })
    currentPage.value = 1
}



</script>

<style lang="scss" scoped>
.goods-table {
    margin-left: 20px;
    margin-top: 20px;
}



</style>