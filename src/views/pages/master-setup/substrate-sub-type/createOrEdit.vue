<template>
  <layout-header></layout-header>
  <layout-sidebar></layout-sidebar>
  <div class="page-wrapper">
    <div class="content">
      <div class="page-header">
        <div class="add-item d-flex">
          <div class="page-title">
            <h4 class="fw-bold">
              {{ route.name == "edit-substrate-sub-type" ? "Edit" : "Create" }}
              Substrate Sub Type
            </h4>
            <h6>
              {{
                route.name == "edit-substrate-sub-type" ? "Edit" : "Create new"
              }}
              substrate sub type
            </h6>
          </div>
        </div>
        <div class="page-btn mt-0">
          <router-link
            :to="{ name: 'substrate-sub-types' }"
            class="btn btn-secondary"
            ><i data-feather="arrow-left" class="me-2"></i>Back</router-link
          >
        </div>
      </div>
      <form class="add-product-form" @submit.prevent="saveSubstrate()">
        <div class="card">
          <div class="card-body add-product">
            <div class="row">
              <div class="col-12">
                <div class="accordions-items-seperate">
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
                          v-model="substrate.material_type"
                          placeholder="Select material type"
                        />
                      </div>
                    </div>
                    <div class="col-sm-6 col-12">
                      <div class="mb-3">
                        <label class="form-label"
                          >Main Type<span class="text-danger ms-1"
                            >*</span
                          ></label
                        >
                        <vue-select
                          :options="main_types"
                          v-model="substrate.main_type"
                          placeholder="Select main type"
                        />
                      </div>
                    </div>
                    <div class="col-sm-6 col-12">
                      <div class="mb-3">
                        <label class="form-label"
                          >Code<span class="text-danger ms-1">*</span></label
                        >
                        <input
                          type="text"
                          class="form-control"
                          placeholder="e.g. MP"
                          v-model="substrate.code"
                        />
                      </div>
                    </div>
                    <div class="col-sm-6 col-12">
                      <div class="mb-3">
                        <label class="form-label"
                          >Description<span class="text-danger ms-1"
                            >*</span
                          ></label
                        >
                        <input
                          type="text"
                          class="form-control"
                          placeholder="e.g. Metpol Board"
                          v-model="substrate.description"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="col-12">
                <div class="accordion-card-one accordion" id="pack_style">
                  <div class="accordion-item border mb-4">
                    <div class="accordion-header" id="headingOne">
                      <div
                        class="accordion-button"
                        data-bs-toggle="collapse"
                        data-bs-target="#pack_styleOne"
                        aria-controls="pack_styleOne"
                      >
                        <div class="addproduct-icon">
                          <h5>
                            <i data-feather="info" class="add-info"></i
                            ><span>Substrate Sub Type</span>
                          </h5>
                          <a href="javascript:void(0);">
                            <i
                              data-feather="chevron-down"
                              class="chevron-down-add"
                            ></i
                          ></a>
                        </div>
                      </div>
                    </div>
                    <div
                      id="pack_styleOne"
                      class="accordion-collapse collapse show"
                      aria-labelledby="headingSpacingOne"
                      data-bs-parent="#pack_style"
                    >
                      <div class="accordion-body">
                        <div class="row">
                          <div class="col-sm-6 col-12">
                            <div class="row">
                              <div class="col-12">
                                <div class="mb-3">
                                  <label class="form-label"
                                    >Production Type<span
                                      class="text-danger ms-1"
                                      >*</span
                                    ></label
                                  >
                                  <vue-select
                                    :options="production_types"
                                    v-model="substrate.production_type"
                                    placeholder="Select"
                                  />
                                </div>
                              </div>
                              <div
                                class="col-12"
                                v-if="substrate.production_type == 2"
                              >
                                <div class="mb-3">
                                  <label class="form-label"
                                    >Process<span class="text-danger ms-1"
                                      >*</span
                                    ></label
                                  >
                                  <vue-select
                                    :options="processes"
                                    v-model="substrate.process"
                                    placeholder="Select"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="col-sm-6 col-12">
                            <div class="row">
                              <div class="col-12">
                                <div class="mb-3">
                                  <label class="form-label"
                                    >Supplier<span class="text-danger ms-1"
                                      >*</span
                                    ></label
                                  >
                                  <vue-select
                                    :options="suppliers"
                                    v-model="substrate.supplier"
                                    placeholder="Select"
                                  />
                                </div>
                              </div>
                              <div class="col-12">
                                <div class="mb-3">
                                  <label class="form-label"
                                    >Waste Multiplier Factor<span
                                      class="text-danger ms-1"
                                      >*</span
                                    ></label
                                  >
                                  <input
                                    type="number"
                                    class="form-control"
                                    placeholder=""
                                    v-model="substrate.waste_multiplier_factor"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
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
                {{
                  route.name == "edit-substrate-sub-type" ? "Update" : "Save"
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
  const substrate = ref({
    id: "",
    material_type: "",
    main_type: "",
    code: "",
    description: "",
    production_type: "",
    waste_multiplier_factor: "",
    supplier: "",
    process: "",
  });
  const predata = ref({});
  const material_types = ref([]);
  const processes = ref([]);
  const main_types = ref([]);
  const production_types = ref([]);
  const suppliers = ref([]);
  const route = useRoute();
  const defaultProcess = ref("");

  const getSubstrate = async () => {
    loading.value = true;
    await store
      .dispatch("get", {
        hasRegion: true,
        endpoint: `substrate-sub-type/${route.params.id}`,
      })
      .then((resp) => {
        substrate.value = resp.data;
        substrate.value.material_type = substrate.value.material_type_id;
        substrate.value.process = substrate.value.process_id;
        substrate.value.production_type = substrate.value.production_type_id;
        substrate.value.supplier = substrate.value.supplier_id;
        substrate.value.main_type = substrate.value.main_type_id;
      });
    loading.value = false;
  };

  const saveSubstrate = async () => {
    console.log("substrate.value", substrate.value);
    loading.value = true;
    var method = `${
      route.name == "edit-substrate-sub-type" ? "patch" : "post"
    }`;
    await store
      .dispatch(method, {
        hasRegion: true,
        endpoint: `substrate-sub-type`,
        details: substrate.value,
      })
      .then((resp) => {
        ToastNotification(
          true,
          `${
            route.name == "edit-substrate-sub-type"
              ? "Substrate sub type updated"
              : "Substrate sub type saved"
          }`
        );
        loading.value = false;
        if (route.name != "edit-substrate-sub-type") {
          window.setTimeout(() => {
            window.location.href = "/master-setup/substrate-sub-types";
          }, 1000);
        }
      })
      .catch(() => {
        loading.value = false;
      });
  };

  const getCreateSubstrateSubTypeData = async () => {
    await store
      .dispatch("get", {
        hasRegion: true,
        endpoint: `get-substrate-sub-type-predata`,
      })
      .then((resp) => {
        predata.value = resp.data;
        material_types.value = resp.data.material_types.map((item) => {
          return { ...item, text: `${item.name}` };
        });
        processes.value = resp.data.processes.map((item) => {
          return { ...item, text: `${item.name}` };
        });
        main_types.value = resp.data.main_types.map((item) => {
          return { ...item, text: `${item.name}` };
        });
        production_types.value = resp.data.production_types.map((item) => {
          return { ...item, text: item.name };
        });
        suppliers.value = resp.data.suppliers.map((item) => {
          return { ...item, text: `${item.name}` };
        });
        const dp = processes.value.find(
          (item) => item.name == "Gravure Printing"
        );
        substrate.value.process = dp ? dp.id : null;
      });
  };

  onMounted(() => {
    if (route.name == "edit-substrate-sub-type") {
      getSubstrate();
    }
    getCreateSubstrateSubTypeData();
  });
</script>
