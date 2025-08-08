import { createApp } from "vue";
import { router } from "@/router";
import App from "@/App.vue";
import VueFeather from "vue-feather";
import store from "./store";

import { BootstrapVue3, BToastPlugin } from "bootstrap-vue-3";
import VueSelect from "vue3-select2-component";
import Antd from "ant-design-vue";
import "ant-design-vue/dist/reset.css";
import Multiselect from "vue-multiselect";
import "vue-multiselect/dist/vue-multiselect.min.css";

/********* Layout component**********/
import Header from "@/views/layouts/pos-header.vue";
import Sidebar from "@/views/layouts/pos-sidebar.vue";
import verticalSidebar from "@/views/layouts/vertical-sidebar.vue";

/********* Breadcrumb component**********/
import Breadcrumb from "@/components/breadcrumb/layout-breadcrumb.vue";

/********* Page component**********/

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-vue/dist/bootstrap-vue.css";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "@fortawesome/fontawesome-free/css/fontawesome.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
// import "boxicons/css/boxicons.min.css";
import "sweetalert2/dist/sweetalert2.min.css";
import "@/assets/css/feather.css";
import "@/assets/css/style.css";
import "@/assets/scss/main.scss";

const app = createApp(App);
/********* Layout component**********/
app.component("layout-header", Header);
app.component("layout-sidebar", Sidebar);
app.component("vertical-sidebar", verticalSidebar);

/********* Breadcrumb component**********/
app.component("layout-breadcrumb", Breadcrumb);

app.component(VueFeather.name, VueFeather);
app.component("vue-select", VueSelect);

app.component("multiselect", Multiselect);
app.use(Antd).use(BootstrapVue3).use(BToastPlugin);

app.use(store);
app.use(router).mount("#app");

//vue3-apexcharts, vue-easy-lightbox, weathericons,vue-clipboard2,typicons.font,
