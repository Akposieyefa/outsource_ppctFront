<template>
  <layout-header></layout-header>
  <layout-sidebar></layout-sidebar>
  <div class="page-wrapper">
    <div class="content">
      <div class="page-header">
        <div class="add-item d-flex">
          <div class="page-title">
            <h4 class="fw-bold">
              {{ route.name == "edit-manufacturing-site" ? "Edit" : "Create" }}
              Manufacturing Site
            </h4>
            <h6>
              {{
                route.name == "edit-manufacturing-site" ? "Edit" : "Create new"
              }}
              manufacturing site
            </h6>
          </div>
        </div>
        <div class="page-btn mt-0">
          <router-link
            :to="{ name: 'manufacturing-sites' }"
            class="btn btn-secondary"
            ><i data-feather="arrow-left" class="me-2"></i>Back</router-link
          >
        </div>
      </div>
      <form class="add-product-form" @submit.prevent="saveManufacturingSite()">
        <div class="add-product">
          <div class="accordions-items-seperate" id="accordionSpacingExample">
            <div class="accordion-item border mb-4">
              <div
                id="SpacingOne"
                class="accordion-collapse collapse show"
                aria-labelledby="headingSpacingOne"
              >
                <div class="accordion-body">
                  <div class="row">
                    <div class="col-12">
                      <div class="mb-3">
                        <label class="form-label"
                          >Location<span class="text-danger ms-1"
                            >*</span
                          ></label
                        >
                        <div class="d-flex location-bd">
                          <input
                            type="text"
                            class="form-control location me-2"
                            v-model="site.location"
                          />
                          <vue-select
                            :options="countries"
                            v-model="site.country"
                            placeholder="Select country"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="row">
                    <div class="col-sm-6 col-12">
                      <div class="mb-3">
                        <label class="form-label"
                          >Currency<span class="text-danger ms-1"
                            >*</span
                          ></label
                        >
                        <vue-select
                          :options="currencies"
                          v-model="site.currency"
                          placeholder="Select currency"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-lg-12">
          <div class="d-flex align-items-center justify-content-start mb-4">
            <button type="submit" class="btn btn-primary" :disabled="loading">
              <span v-if="loading"> Loading... </span>
              <span v-else>
                {{
                  route.name == "edit-manufacturing-site" ? "Update" : "Save"
                }}
              </span>
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>
<script setup>
  import { onMounted, ref } from "vue";
  import store from "@/store";
  import { useRoute } from "vue-router";
  import { ToastNotification } from "@/core";

  const loading = ref(false);
  const site = ref({
    id: "",
    location: "",
    country: "",
    currency: "",
  });
  const currencies = ref([]);
  const countries = ref([]);
  const route = useRoute();

  const getManufacturingSite = async () => {
    loading.value = true;
    await store
      .dispatch("get", {
        hasRegion: true,
        endpoint: `manufacturing-site/${route.params.id}`,
      })
      .then((resp) => {
        site.value = resp.data;
        site.value.currency = site.value.currency_id;
        site.value.country = site.value.country_id;
      });
    loading.value = false;
  };

  const saveManufacturingSite = async () => {
    console.log("site.value", site.value);
    loading.value = true;
    var method = `${
      route.name == "edit-manufacturing-site" ? "patch" : "post"
    }`;
    await store
      .dispatch(method, {
        hasRegion: true,
        endpoint: `manufacturing-site`,
        details: site.value,
      })
      .then((resp) => {
        ToastNotification(
          true,
          `${
            route.name == "edit-manufacturing-site"
              ? "Manufacturing site updated"
              : "Manufacturing site saved"
          }`
        );
        loading.value = false;
        window.setTimeout(() => {
          window.location.href = "/master-setup/manufacturing-sites";
        }, 1000);
      })
      .catch(() => {
        loading.value = false;
      });
  };

  const getCurrencies = async () => {
    await store
      .dispatch("get", {
        hasRegion: true,
        endpoint: `get-all-currencies`,
      })
      .then((resp) => {
        currencies.value = resp.data.map((item) => {
          return { ...item, text: item.code };
        });
      });
  };

  const getCountries = async () => {
    await store
      .dispatch("get", {
        hasRegion: false,
        endpoint: `all-countries`,
      })
      .then((resp) => {
        countries.value = resp.data.map((item) => {
          return { ...item, text: item.name };
        });
      });
  };

  onMounted(() => {
    console.log(route);
    if (route.name == "edit-manufacturing-site") {
      getManufacturingSite();
    }
    getCurrencies();
    getCountries();
  });
</script>

<style>
  .location {
    max-width: 13em;
  }
  .location-bd .select2.select2-container.select2-container--default {
    min-width: 19em !important;
    max-width: 19em !important;
  }
</style>
