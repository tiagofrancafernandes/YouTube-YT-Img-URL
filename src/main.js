import { createApp } from 'vue';
import Vue3Toastify from 'vue3-toastify';
import App from './App.vue';
import router from './router';
import './styles/style.css';
import 'vue3-toastify/dist/index.css';

const app = createApp(App);

app.use(router);
app.use(Vue3Toastify, {
    autoClose: 2500,
    position: 'top-right',
});

app.mount('#app');
