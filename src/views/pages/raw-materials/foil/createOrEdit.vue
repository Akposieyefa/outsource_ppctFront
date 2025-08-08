<template>
  <layout-header></layout-header>
  <layout-sidebar></layout-sidebar>
  <div class="page-wrapper">
    <div class="content">
      <div class="page-header">
        <div class="add-item d-flex">
          <div class="page-title">
            <h4 class="fw-bold">
              {{ route.name == "edit-foil" ? "Edit" : "Create" }}
              Foil
            </h4>
            <h6>
              {{ route.name == "edit-foil" ? "Edit" : "Create new" }}
              foil
            </h6>
          </div>
        </div>
        <div class="page-btn mt-0">
          <router-link :to="{ name: 'foils' }" class="btn btn-secondary"
            ><i data-feather="arrow-left" class="me-2"></i>Back</router-link
          >
        </div>
      </div>
      <form class="add-product-form" @submit.prevent="saveFoil()">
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
                      <div class="row">
                        <div class="col-sm-6 col-12">
                          <div class="mb-3">
                            <label class="form-label">Material type</label>
                            <input
                              type="text"
                              class="form-control"
                              disabled
                              value="Printed Packaging"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="col-sm-6 col-12">
                      <div class="mb-3">
                        <label class="form-label"
                          >Supplier Site<span class="text-danger ms-1"
                            >*</span
                          ></label
                        >
                        <vue-select
                          :options="supplier_sites"
                          v-model="v$.supplier_site.$model"
                          :class="[
                            v$.supplier_site.$error === true
                              ? 'border-danger'
                              : '',
                          ]"
                          placeholder="Select..."
                        />
                        <div
                          v-for="error of v$.supplier_site.$errors"
                          :key="error.$uid"
                          class="input-errors"
                        >
                          {{ error.$message }}
                        </div>
                      </div>
                    </div>
                    <div class="col-sm-6 col-12">
                      <div class="mb-3">
                        <label class="form-label"
                          >Foil Grade<span class="text-danger ms-1"
                            >*</span
                          ></label
                        >
                        <vue-select
                          :options="foil_grades"
                          v-model="v$.foil_grade.$model"
                          :class="[
                            v$.foil_grade.$error === true
                              ? 'border-danger'
                              : '',
                          ]"
                          placeholder="Select..."
                        />
                        <div
                          v-for="error of v$.foil_grade.$errors"
                          :key="error.$uid"
                          class="input-errors"
                        >
                          {{ error.$message }}
                        </div>
                      </div>
                    </div>
                    <div class="col-sm-6 col-12">
                      <div class="mb-3">
                        <label class="form-label"
                          >Foil Supplier<span class="text-danger ms-1"
                            >*</span
                          ></label
                        >
                        <vue-select
                          :options="foil_suppliers"
                          v-model="v$.foil_supplier.$model"
                          :class="[
                            v$.foil_supplier.$error === true
                              ? 'border-danger'
                              : '',
                          ]"
                        />
                        <div
                          v-for="error of v$.foil_supplier.$errors"
                          :key="error.$uid"
                          class="input-errors"
                        >
                          {{ error.$message }}
                        </div>
                      </div>
                    </div>
                    <div class="col-sm-6 col-12">
                      <div class="mb-3">
                        <label class="form-label"
                          >Foil Cost Delivered Duty Paid<span
                            class="text-danger ms-1"
                            >*</span
                          ></label
                        >
                        <div class="input-flex">
                          <div
                            class="if-inputs"
                            :class="[
                              v$.currency.$error === true ||
                              v$.foil_cost_delivered_duty_paid.$error === true
                                ? 'border-danger'
                                : '',
                            ]"
                          >
                            <vue-select
                              :options="currencies"
                              v-model="v$.currency.$model"
                              placeholder="Select..."
                            />
                            <input
                              type="number"
                              class="form-control"
                              v-model="v$.foil_cost_delivered_duty_paid.$model"
                            />
                          </div>

                          <p class="my-0 py-0 measurement">
                            per 100m<sup>2</sup>
                          </p>
                        </div>
                        <div
                          v-for="error of v$.currency.$errors"
                          :key="error.$uid"
                          class="input-errors"
                        >
                          {{ error.$message }}
                        </div>
                        <div
                          v-for="error of v$.foil_cost_delivered_duty_paid
                            .$errors"
                          :key="error.$uid"
                          class="input-errors"
                        >
                          {{ error.$message }}
                        </div>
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
                {{ route.name == "edit-foil" ? "Update" : "Save" }}
              </span>
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>
<script setup>
  import { onMounted, ref, watch } from "vue";
  import { ToastNotification } from "@/core";
  import { useRoute } from "vue-router";
  import store from "@/store";
  import useVuelidate from "@vuelidate/core";
  import { folioRule } from "@/core";

  const details = ref({
    id: "",
    material_type: "",
    supplier_site: "",
    currency: "",
    foil_grade: "",
    foil_supplier: "",
    foil_cost_delivered_duty_paid: "",
  });

  const v$ = useVuelidate(folioRule, details);
  const route = useRoute();
  const loading = ref(false);
  const supplier_sites = ref([]);
  const foil_grades = ref([]);
  const foil_suppliers = ref([]);
  const currencies = ref([]);

  const saveFoil = async () => {
    loading.value = true;
    var method = `${route.name == "edit-foil" ? "patch" : "post"}`;
    v$.value.$validate();
    await store
      .dispatch(method, {
        hasRegion: true,
        endpoint: "foil",
        details: details.value,
      })
      .then((resp) => {
        ToastNotification(
          true,
          `${route.name == "edit-foil" ? "Foil updated" : "Foil saved"}`
        );
        loading.value = false;
        if (route.name != "edit-foil") {
          window.setTimeout(() => {
            window.location.href = "/raw-material/foils";
          }, 1000);
        }
      })
      .catch(() => {
        loading.value = false;
      });
  };

  const getFolio = async () => {
    loading.value = true;
    await store
      .dispatch("get", {
        hasRegion: true,
        endpoint: `foil/${route.params.id}`,
      })
      .then((resp) => {
        details.value = resp.data;
        details.value.supplier_site = resp.data.supplier_site_id;
        details.value.foil_grade = resp.data.foil_grade_id;
        details.value.foil_supplier = resp.data.foil_supplier_id;
        details.value.currency = resp.data.currency_id;
        console.log("details", details.value);
      });
    loading.value = false;
  };

  const getCreateFoilPreData = async () => {
    await store
      .dispatch("get", {
        hasRegion: true,
        endpoint: `get-foil-predata`,
      })
      .then((resp) => {
        // material_types.value = resp.data.material_types.map((item) => {
        //   return { ...item, text: `${item.name}` };
        // });
        supplier_sites.value = resp.data.supplier_sites.map((item) => {
          return { ...item, text: `${item.name}` };
        });
        foil_grades.value = resp.data.foil_grades.map((item) => {
          return { ...item, text: `${item.name}` };
        });
        foil_suppliers.value = resp.data.foil_suppliers.map((item) => {
          return { ...item, text: `${item.name}` };
        });
        currencies.value = resp.data.currencies.map((item) => {
          return { ...item, text: `${item.code}` };
        });
      });
  };

  onMounted(async () => {
    if (route.name == "edit-foil") {
      getFolio();
    }
    getCreateFoilPreData();
  });
</script>
