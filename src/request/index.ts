import axios from "axios";
export const loginService = axios.create({
    // 登录接口地址
    baseURL:'http://127.0.0.1:4523/m1/7376614-7108658-default/m1/7376614-7108658-default',
})
export const goodsService = axios.create({
    // 获取商品列表接口
    baseURL:'http://127.0.0.1:4523/m1/7376614-7108658-default',
    timeout:5000,
})
export const menuService = axios.create({
    // 获取商品列表接口
    baseURL:'http://127.0.0.1:4523/m1/7376614-7108658-default',
    timeout:5000,
})

loginService.interceptors.request.use((config)=>{
    config.headers = config.headers || {}
    if(localStorage.getItem('token')) {
        config.headers.token = localStorage.getItem('token') || ''
    }
    return config
})
loginService.interceptors.response.use(
    (res)=>{
    // const code:number = res.data.code
    // if(code != 200) {
    //     return Promise.reject(res.data)
    // }
    return res.data
    },
    (err)=>
        {console.log(err);
    }
)
goodsService.interceptors.request.use((config)=>{
    config.headers = config.headers || {}
    if(localStorage.getItem('token')) {
        config.headers.token = localStorage.getItem('token') || ''
    }
    return config
})
goodsService.interceptors.response.use(
    (res)=>{
    // const code:number = res.data.code
    // if(code != 200) {
    //     return Promise.reject(res.data)
    // }
    return res.data
    },
    (err)=>
        {console.log(err);
    }
)
menuService.interceptors.request.use((config)=>{
    config.headers = config.headers || {}
    if(localStorage.getItem('token')) {
        config.headers.token = localStorage.getItem('token') || ''
    }
    return config
})
menuService.interceptors.response.use(
    (res)=>{
    // const code:number = res.data.code
    // if(code != 200) {
    //     return Promise.reject(res.data)
    // }
    return res
    },
    (err)=>
        {console.log(err);
    }
)