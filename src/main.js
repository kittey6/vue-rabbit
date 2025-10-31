import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/es/locale/lang/zh-cn' //引入中文语言包
import router from './router'
import './styles/common.css'
import { lazyPlugin } from './directives/index'
import {componentPlugin} from './components/index'
const pinia = createPinia()
const app = createApp(App)

//持久化插件

app.use(ElementPlus, { locale: zhCn }) //使用中文语言包
app.use(pinia)
app.use(router)
//使用懒加载
app.use(lazyPlugin)
app.use(componentPlugin)
app.mount('#app')
pinia.use(piniaPluginPersistedstate)


