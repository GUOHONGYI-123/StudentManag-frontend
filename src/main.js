import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'      // 引入组件库
import 'element-plus/dist/index.css'        // 引入组件库的样式

const app = createApp(App)

app.use(router)
app.use(ElementPlus)

app.mount('#app')
