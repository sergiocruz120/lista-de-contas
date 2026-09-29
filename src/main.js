import { createApp } from 'vue';
import App from './App.vue';
import router from './core/router'; // ajuste o caminho
import store from './store';

createApp(App).use(store).use(router).mount('#app');