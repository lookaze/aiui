import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './styles/main.css'
import { registerAllComponents } from './components/register'

// Register scenarios (side-effect imports)
import './scenarios/form-fill'
import './scenarios/data-review'
import './scenarios/file-upload'
import './scenarios/gallery'

const app = createApp(App)
app.use(createPinia())

registerAllComponents()

app.mount('#app')
