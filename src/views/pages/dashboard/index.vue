<template>
  <div class="account-page">
    <div class="account-content">
      <div class="login-wrapper login-new">
        <div class="container">
          <div class="login-content user-login">
            <div class="login-logo">
              <img src="@/assets/img/logo2.png" alt="img" />
              <router-link to="/dashboard" class="login-logo logo-white">
                <img src="@/assets/img/logo-white.png" alt="" />
              </router-link>
            </div>
            <div>
              <div
                class="card"
                bis_skin_checked="1"
                v-for="(region, index) in regions"
                :key="index"
              >
                <a
                  href="javascript:void()"
                  @click.prevent="selectRegion(region)"
                  class="card-body"
                  bis_skin_checked="1"
                >
                  <div class="card-text" bis_skin_checked="1">
                    <p class="mb-0">
                      {{ region.name }}
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
  import { onMounted, ref } from "vue";
  import { router } from "@/router";
  import store from "@/store";
  export default {
    setup() {
      const regions = ref([]);

      const selectRegion = (value) => {
        store.commit("setRegion", value);
        router.push("/master-setup/brands");
      };

      onMounted(() => {
        store.commit("getUser");
        regions.value = store.state.user.regions;
      });
      return {
        regions,
        selectRegion,
      };
    },
  };
</script>
<style scoped>
  form {
    width: 50em;
  }
  .card .card-body {
    width: 35em;
  }
  @media (max-width: 576px) {
    form {
      width: 100%;
    }
  }
</style>
