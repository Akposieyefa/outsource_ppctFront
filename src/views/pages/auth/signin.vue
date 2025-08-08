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
            <Form
              @submit="onSubmit"
              :validation-schema="schema"
              v-slot="{ errors }"
            >
              <div class="login-userset">
                <div class="login-userheading">
                  <h3>Sign In</h3>
                </div>
                <div class="form-login">
                  <label class="form-label">Username</label>
                  <div class="form-addons">
                    <Field
                      name="username"
                      type="text"
                      v-model="username"
                      class="form-control"
                      :class="{ 'is-invalid': errors.username }"
                    />
                    <div class="invalid-feedback">{{ errors.username }}</div>
                  </div>
                </div>
                <div class="form-login">
                  <label>Password</label>
                  <div class="pass-group">
                    <Field
                      name="password"
                      :type="showPassword ? 'text' : 'password'"
                      v-model="password"
                      class="form-control pass-input"
                      :class="{ 'is-invalid': errors.password }"
                    />
                    <span @click="toggleShow" class="toggle-password">
                      <i
                        :class="{
                          'fas fa-eye': showPassword,
                          'fas fa-eye-slash': !showPassword,
                        }"
                      ></i>
                    </span>
                    <div class="invalid-feedback">{{ errors.password }}</div>
                  </div>
                </div>
                <div class="form-login authentication-check">
                  <div class="row">
                    <div class="col-6">
                      <div class="custom-control custom-checkbox">
                        <label class="checkboxs ps-4 mb-0 pb-0 line-height-1">
                          <input type="checkbox" />
                          <span class="checkmarks"></span>Remember me
                        </label>
                      </div>
                    </div>
                    <div class="col-6 text-end">
                      <router-link class="forgot-link" to="/forgot-password-3"
                        >Forgot Password?</router-link
                      >
                    </div>
                  </div>
                </div>
                <div class="form-login">
                  <button
                    class="btn btn-login"
                    type="submit"
                    :disabled="loading"
                  >
                    {{ loading ? "Loading" : "Sign In" }}
                  </button>
                </div>
              </div>
            </Form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
  import { ref } from "vue";
  import { router } from "@/router";
  import { Form, Field } from "vee-validate";
  import * as Yup from "yup";
  import store from "@/store";
  import { ToastNotification } from "@/core";
  export default {
    components: {
      Form,
      Field,
    },
    data() {
      return {
        showPassword: false,
        password: null,
        emailError: "",
        passwordError: "",
      };
    },
    computed: {
      buttonLabel() {
        return this.showPassword ? "Hide" : "Show";
      },
    },
    methods: {
      toggleShow() {
        this.showPassword = !this.showPassword;
      },
    },
    setup() {
      const username = ref("");
      const password = ref("");
      const loading = ref(false);
      const schema = Yup.object().shape({
        username: Yup.string().required("Username is required"),
        password: Yup.string().required("Password is required"),
      });
      const onSubmit = (values) => {
        loading.value = true;
        store
          .dispatch("post", {
            hasRegion: false,
            endpoint: "login",
            details: {
              username: username.value,
              password: password.value,
            },
          })
          .then((resp) => {
            loading.value = false;
            store.commit("setUser", resp.data);
            ToastNotification(true, "Login successful");
            router.push("/setup");
          })
          .catch(() => {
            loading.value = false;
          });
      };
      return {
        schema,
        onSubmit,
        checked: ref(false),
        username,
        password,
        loading,
      };
    },
  };
</script>
<style scoped>
  form {
    width: 50em;
  }
  @media (max-width: 576px) {
    form {
      width: 100%;
    }
  }
</style>
