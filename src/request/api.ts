import {loginService} from '@/request/index'
import {goodsService} from '@/request/index'
import {menuService} from '@/request/index'
interface RuleForm {
    username:string
    password:string
}
export default {
    getUser(data:RuleForm) {
    return loginService({
        url:'/user',
        method:'post',
        data
    })
    },
    getList() {
        return goodsService({
            url:'/getList',
            method:'get'
        })
    },
    // 获取menuList
    getMenu() {
        return menuService({
            url:'/getMenu',
            method:'get'
        })
    }
}
