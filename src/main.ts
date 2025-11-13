import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { userCounterStore } from './stores/store'

import api from '@/request/api'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'
import router from './router'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

const app = createApp(App)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
app.config.globalProperties.$api = api
app.use(createPinia())
const store = userCounterStore()
if (store.state.menuList.length > 0) {
  store.addMenu(router)  // 重新添加动态路由
}
app.use(ElementPlus)
app.use(router)


app.mount('#app')
