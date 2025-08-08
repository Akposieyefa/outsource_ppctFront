<template>
  <div class="sidebar" id="sidebar">
    <div class="sidebar-inner slimscroll w-100">
      <perfect-scrollbar
        class="scroll-area"
        :settings="settings"
        @ps-scroll-y="scrollHanle"
      >
        <div id="sidebar-menu" class="sidebar-menu">
          <!-- <user-menu></user-menu> -->
          <vertical-sidebar></vertical-sidebar>
        </div>
      </perfect-scrollbar>
    </div>
  </div>
</template>

<script>
  import { PerfectScrollbar } from "vue3-perfect-scrollbar";
  import "vue3-perfect-scrollbar/dist/vue3-perfect-scrollbar.css";
  import store from "@/store";
  export default {
    components: {
      PerfectScrollbar,
    },
    data() {
      return {
        settings: {
          suppressScrollX: true,
        },
      };
    },
    methods: {
      scrollHanle() {},
    },
    // mounted() {
    //   store.commit("getUser");
    //   console.log("jjjj", store.state);
    // },
  };
</script>
