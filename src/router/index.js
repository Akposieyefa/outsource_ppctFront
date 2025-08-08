import { createRouter, createWebHistory } from "vue-router";
import SignIn from "@/views/pages/auth/signin.vue";
import Forgot_Password from "@/views/pages/auth/forgot-password.vue";
import Reset_Password from "@/views/pages/auth/reset-password.vue";
import AdminDashboard from "@/views/pages/dashboard/admin-dashboard.vue";
import Setup from "@/views/pages/dashboard/index.vue";

import MasterSetup from "./master-setup";
import Foils from "./raw-material";
import otherRoutes from "./other";
const routes = [
  {
    path: "/",
    redirect: "/login",
  },
  {
    path: "/login",
    name: "sign-in",
    component: SignIn,
  },
  {
    path: "/forgot-password",
    name: "forgot-password",
    component: Forgot_Password,
  },
  {
    path: "/reset-password",
    name: "reset-password",
    component: Reset_Password,
  },

  ...MasterSetup,
  ...Foils,
  ...otherRoutes,

  {
    path: "/dashboard",
    name: "dashboard",
    component: AdminDashboard,
  },

  {
    path: "/setup",
    name: "setup",
    component: Setup,
  },

  {
    path: "/:pathMatch(.*)*",
    name: "page-not-found",
    component: AdminDashboard,
  },
];

export const router = createRouter({
  history: createWebHistory(),
  linkActiveClass: "active",
  routes,
});

router.afterEach((to) => {
  let title = to.meta.title;
  title = title ? `${title} | PPCT` : "Printed Packaging Costing Tool";

  document.title = title;
});

router.beforeEach((to, from, next) => {
  // Scroll to the top of the page
  window.scrollTo({ top: 0, behavior: "smooth" });
  // Continue with the navigation
  next();
});
