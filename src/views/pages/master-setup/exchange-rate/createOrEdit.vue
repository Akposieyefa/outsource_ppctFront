<template>
  <layout-header></layout-header>
  <layout-sidebar></layout-sidebar>
  <div class="page-wrapper">
    <div class="content">
      <div class="page-header">
        <div class="add-item d-flex">
          <div class="page-title">
            <h4 class="fw-bold">
              {{ route.name == "edit-exchange-rate" ? "Edit" : "Create" }}
              Exchange Rate
            </h4>
            <h6>
              {{ route.name == "edit-exchange-rate" ? "Edit" : "Create new" }}
              exchange rate
            </h6>
          </div>
        </div>
        <div class="page-btn mt-0">
          <router-link
            :to="{ name: 'exchange-rates' }"
            class="btn btn-secondary"
            ><i data-feather="arrow-left" class="me-2"></i>Back</router-link
          >
        </div>
      </div>
      <form class="add-product-form" @submit.prevent="saveRate()">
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
                    <div class="col-sm-6 col-12">
                      <div class="mb-3">
                        <label class="form-label"
                          >Material Type<span class="text-danger ms-1"
                            >*</span
                          ></label
                        >
                        <vue-select
                          :options="material_types"
                          v-model="rate.material_type"
                          placeholder="Select material type"
                        />
                      </div>
                    </div>
                    <div class="col-sm-6 col-12">
                      <div class="mb-3">
                        <label class="form-label"
                          >Currency<span class="text-danger ms-1"
                            >*</span
                          ></label
                        >
                        <vue-select
                          :options="currencies"
                          v-model="rate.currency"
                          placeholder="Select currency"
                        />
                      </div>
                    </div>
                  </div>
                  <div class="row">
                    <div class="col-sm-6 col-12">
                      <div class="mb-3">
                        <label class="form-label"
                          >Date From<span class="text-danger ms-1"
                            >*</span
                          ></label
                        >
                        <input
                          type="date"
                          v-model="rate.date_from"
                          class="form-control"
                        />
                      </div>
                    </div>
                    <div class="col-sm-6 col-12">
                      <div class="mb-3">
                        <label class="form-label"
                          >Date To<span class="text-danger ms-1">*</span></label
                        >
                        <input
                          type="date"
                          v-model="rate.date_to"
                          class="form-control"
                        />
                      </div>
                    </div>
                    <div class="col-sm-6 col-12">
                      <div class="mb-3">
                        <label class="form-label"
                          >Rate<span class="text-danger ms-1">*</span></label
                        >
                        <input
                          type="number"
                          v-model="rate.rate"
                          step="0.01"
                          class="form-control"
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
                {{ route.name == "edit-exchange-rate" ? "Update" : "Save" }}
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
  const rate = ref({
    id: "",
    material_type: "",
    rate: "",
    date_from: "",
    date_to: "",
    currency: "",
  });
  const currencies = ref([]);
  const material_types = ref([]);
  const route = useRoute();

  const getExchangeRate = async () => {
    loading.value = true;
    await store
      .dispatch("get", {
        hasRegion: true,
        endpoint: `exchange-rate/${route.params.id}`,
      })
      .then((resp) => {
        rate.value = resp.data;
        rate.value.currency = rate.value.currency_id;
        rate.value.material_type = rate.value.material_type_id;
        console.log("rate", resp);
      });
    loading.value = false;
  };

  const saveRate = async () => {
    loading.value = true;
    var method = `${route.name == "edit-exchange-rate" ? "patch" : "post"}`;
    await store
      .dispatch(method, {
        hasRegion: true,
        endpoint: `exchange-rate`,
        details: rate.value,
      })
      .then((resp) => {
        ToastNotification(
          true,
          `${
            route.name == "edit-exchange-rate"
              ? "Exchange rate updated"
              : "Exchange rate saved"
          }`
        );
        loading.value = false;
        if (route.name != "edit-exchange-rate") {
          window.setTimeout(() => {
            window.location.href = "/master-setup/exchange-rates";
          }, 1000);
        }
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

  const getMaterialType = async () => {
    await store
      .dispatch("get", {
        hasRegion: false,
        endpoint: `material-types`,
      })
      .then((resp) => {
        material_types.value = resp.data.map((item) => {
          return { ...item, text: item.name };
        });
      });
  };

  onMounted(() => {
    console.log(route);
    if (route.name == "edit-exchange-rate") {
      getExchangeRate();
    }
    getCurrencies();
    getMaterialType();
  });
</script>
