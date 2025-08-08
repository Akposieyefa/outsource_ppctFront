<template>
  <!-- Header -->
  <div class="header">
    <!-- Logo -->
    <div class="header-left active">
      <router-link to="/dashboard" class="logo logo-normal">
        <img src="@/assets/img/logo2.png" alt="" />
      </router-link>
      <a id="toggle_btn" href="javascript:void(0);" @click="toggleSidebar">
        <vue-feather type="chevrons-left"></vue-feather>
      </a>
    </div>
    <!-- /Logo -->

    <a
      id="mobile_btn"
      class="mobile_btn"
      href="javascript:void(0);"
      @click="toggleSidebar1"
    >
      <span class="bar-icon">
        <span></span>
        <span></span>
        <span></span>
      </span>
    </a>

    <!-- Header Menu -->
    <ul class="nav user-menu">
      <!-- Search -->
      <li class="nav-item nav-searchinputs"></li>

      <li class="nav-item dropdown has-arrow main-drop">
        <a
          href="javascript:void(0);"
          class="dropdown-toggle nav-link userset"
          data-bs-toggle="dropdown"
        >
          <span class="user-info">
            <span class="user-letter">
              <img
                src="@/assets/img/profiles/avator1.jpg"
                alt=""
                class="img-fluid"
              />
            </span>
            <span class="user-detail d-block">
              <span class="user-name">
                {{ user?.firstname }} {{ user?.lastname }}</span
              >
              <span class="user-role">Super Admin</span>
            </span>
          </span>
        </a>
        <div class="dropdown-menu menu-drop-user">
          <div class="profilename">
            <div class="profileset">
              <div class="profilesets">
                <h6>
                  {{ user?.firstname }}
                  {{ user?.lastname }}
                </h6>
                <h6>Super Admin</h6>
              </div>
            </div>
            <hr class="m-0" />
            <router-link class="dropdown-item" to="/profile">
              <vue-feather class="me-2" type="user"></vue-feather> My
              Profile</router-link
            >

            <hr class="m-0" />
            <router-link class="dropdown-item logout pb-0" to="/"
              ><img
                src="@/assets/img/icons/log-out.svg"
                class="me-2"
                alt="img"
              />Logout</router-link
            >
          </div>
        </div>
      </li>
    </ul>
    <!-- /Header Menu -->

    <!-- Mobile Menu -->
    <div class="dropdown mobile-user-menu">
      <a
        href="javascript:void(0);"
        class="nav-link dropdown-toggle"
        data-bs-toggle="dropdown"
        aria-expanded="false"
        ><i class="fa fa-ellipsis-v"></i
      ></a>
      <div class="dropdown-menu dropdown-menu-right">
        <router-link class="dropdown-item" to="/profile"
          >My Profile</router-link
        >
        <router-link class="dropdown-item" to="/">Logout</router-link>
      </div>
    </div>
    <!-- /Mobile Menu -->
  </div>
  <!-- /Header -->
</template>

<script>
  import store from "@/store";
  import { ref } from "vue";
  export default {
    data() {
      return {
        user: null,
      };
    },
    mounted() {
      this.initMouseoverListener();
      store.commit("getUser");
      store.commit("getRegion");
      this.user = store.state.user;
    },
    methods: {
      toggleSidebar1() {
        const body = document.body;
        body.classList.toggle("slide-nav");
      },
      toggleSidebar() {
        const body = document.body;
        body.classList.toggle("mini-sidebar");
      },
      initFullScreen() {
        document.body.classList.toggle("fullscreen-enable");
        if (
          !document.fullscreenElement &&
          /* alternative standard method */
          !document.mozFullScreenElement &&
          !document.webkitFullscreenElement
        ) {
          // current working methods
          if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen();
          } else if (document.documentElement.mozRequestFullScreen) {
            document.documentElement.mozRequestFullScreen();
          } else if (document.documentElement.webkitRequestFullscreen) {
            document.documentElement.webkitRequestFullscreen(
              Element.ALLOW_KEYBOARD_INPUT
            );
          }
        } else {
          if (document.cancelFullScreen) {
            document.cancelFullScreen();
          } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
          } else if (document.webkitCancelFullScreen) {
            document.webkitCancelFullScreen();
          }
        }
      },

      initMouseoverListener() {
        document.addEventListener("mouseover", this.handleMouseover);
      },
      handleMouseover(e) {
        e.stopPropagation();

        const body = document.body;
        const toggleBtn = document.getElementById("toggle_btn");

        if (
          body.classList.contains("mini-sidebar") &&
          this.isElementVisible(toggleBtn)
        ) {
          const target = e.target.closest(".sidebar, .header-left");

          if (target) {
            body.classList.add("expand-menu");
            this.slideDownSubmenu();
          } else {
            body.classList.remove("expand-menu");
            this.slideUpSubmenu();
          }

          e.preventDefault();
        }
      },
      isElementVisible(element) {
        return element.offsetWidth > 0 || element.offsetHeight > 0;
      },
      slideDownSubmenu() {
        const subdropPlusUl = document.getElementsByClassName("subdrop");
        for (let i = 0; i < subdropPlusUl.length; i++) {
          const submenu = subdropPlusUl[i].nextElementSibling;
          if (submenu && submenu.tagName.toLowerCase() === "ul") {
            submenu.style.display = "block";
          }
        }
      },
      slideUpSubmenu() {
        const subdropPlusUl = document.getElementsByClassName("subdrop");
        for (let i = 0; i < subdropPlusUl.length; i++) {
          const submenu = subdropPlusUl[i].nextElementSibling;
          if (submenu && submenu.tagName.toLowerCase() === "ul") {
            submenu.style.display = "none";
          }
        }
      },
    },
    beforeUnmount() {
      document.removeEventListener("mouseover", this.handleMouseover);
    },
    setup() {},
  };
</script>
<style scoped>
  .header-left .logo {
    display: block !important;
    height: 100%;
  }
  .header-left .logo img {
    width: 100% !important;
    height: 100%;
    object-fit: contain;
  }
</style>
