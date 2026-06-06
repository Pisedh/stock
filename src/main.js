import { createApp } from 'vue';
import App from './App.vue';
import router from './router/'; // Ensure the correct path to the router file
import './style.css';
import  VueApexCharts from "vue3-apexcharts";
createApp(App).use(router).use(VueApexCharts).component("apexchart", VueApexCharts).mount('#app');

