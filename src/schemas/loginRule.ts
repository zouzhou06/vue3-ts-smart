import type { RuleForm } from "@/type/login";
import type { FormRules } from "element-plus";
import { reactive } from "vue";

export const rules = reactive<FormRules<RuleForm>>({
    username:[
        {required:true,message:'请输入账号！',trigger:'blur'},
        {min:0,max:100,message:'长度在3-6个字符之间',trigger:'blur'}
    ],
    password:[
        {required:true,message:'请输入密码！',trigger:'blur'},
        {min:0,max:100,message:'长度在3-6个字符之间',trigger:'blur'}
    ],
})