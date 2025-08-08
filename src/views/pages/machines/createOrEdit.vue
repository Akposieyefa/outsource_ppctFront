<template>
  <layout-header></layout-header>
  <layout-sidebar></layout-sidebar>
  <div class="page-wrapper">
    <div class="content">
      <div class="page-header">
        <div class="add-item d-flex">
          <div class="page-title">
            <h4 class="fw-bold">
              {{ route.name == "edit-machine" ? "Edit" : "Create" }}
              Machine
            </h4>
            <h6>
              {{ route.name == "edit-machine" ? "Edit" : "Create new" }}
              machine
            </h6>
          </div>
        </div>
        <div class="page-btn mt-0">
          <router-link :to="{ name: 'machines' }" class="btn btn-secondary"
            ><i data-feather="arrow-left" class="me-2"></i>Back</router-link
          >
        </div>
      </div>
      <form @submit.prevent="saveMachine">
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
                          v-model="machine.material_type"
                          @change="validateForm"
                        />
                        <p class="text-danger">{{ errors.material_type }}</p>
                      </div>
                    </div>
                    <div class="col-sm-6 col-12">
                      <div class="mb-3">
                        <label class="form-label"
                          >Process<span class="text-danger ms-1">*</span></label
                        >
                        <vue-select
                          :options="processes"
                          v-model="machine.process"
                          @select="setProcess"
                          @change="validateForm"
                          placeholder="Select process"
                        />
                        <p class="text-danger">{{ errors.process }}</p>
                      </div>
                    </div>
                  </div>
                  <div class="row">
                    <div class="col-sm-6 col-12">
                      <div class="mb-3">
                        <label class="form-label"
                          >Machine code<span class="text-danger ms-1"
                            >*</span
                          ></label
                        >
                        <input
                          type="text"
                          v-model="machine.machine_code"
                          @blur="validateForm"
                          class="form-control"
                        />
                        <p class="text-danger">{{ errors.machine_code }}</p>
                      </div>
                    </div>
                    <div class="col-sm-6 col-12">
                      <div class="mb-3">
                        <label class="form-label"
                          >Machine description<span class="text-danger ms-1"
                            >*</span
                          ></label
                        >
                        <input
                          type="text"
                          v-model="machine.machine_description"
                          @blur="validateForm"
                          class="form-control"
                        />
                        <p class="text-danger">
                          {{ errors.machine_description }}
                        </p>
                      </div>
                    </div>
                    <div class="col-sm-6 col-12" v-if="process.has_feed_type">
                      <div class="mb-3">
                        <label class="form-label"
                          >Feed type<span class="text-danger ms-1"
                            >*</span
                          ></label
                        >
                        <vue-select
                          :options="feed_types"
                          v-model="machine.feed_type"
                          placeholder="Select feed type"
                        />
                        <p class="text-danger">
                          {{ errors.feed_type }}
                        </p>
                      </div>
                    </div>
                    <div
                      class="col-sm-6 col-12"
                      v-if="process.has_max_rated_run_speed"
                    >
                      <div class="mb-3">
                        <label class="form-label"
                          >Maximum Rated Run Speed as info</label
                        >
                        <input
                          type="number"
                          v-model="machine.max_rated_run_speed"
                          @blur="validateForm"
                          class="form-control"
                        />
                      </div>
                    </div>
                    <div
                      class="col-sm-6 col-12"
                      v-if="process.has_no_of_stations"
                    >
                      <div class="mb-3">
                        <label class="form-label"
                          >Number of Stations<span class="text-danger ms-1"
                            >*</span
                          ></label
                        >
                        <input
                          type="number"
                          v-model="machine.no_of_stations"
                          @blur="validateForm"
                          class="form-control"
                        />
                        <p class="text-danger">
                          {{ errors.no_of_stations }}
                        </p>
                      </div>
                    </div>
                    <div
                      class="col-sm-6 col-12"
                      v-if="process.has_cut_crease_type"
                    >
                      <div class="mb-3">
                        <label class="form-label"
                          >Cut & Crease Type<span class="text-danger ms-1"
                            >*</span
                          ></label
                        >
                        <div>
                          <div
                            class="form-check form-check-inline"
                            bis_skin_checked="1"
                          >
                            <input
                              class="form-check-input"
                              type="radio"
                              name="cut_crease_type"
                              id="inlineRadio1"
                              value="not applicable"
                              @blur="validateForm"
                              v-model="machine.cut_crease_type"
                            /><label class="form-label" for="inlineRadio1"
                              >Not Applicable</label
                            >
                          </div>
                          <div
                            class="form-check form-check-inline"
                            bis_skin_checked="1"
                          >
                            <input
                              class="form-check-input"
                              type="radio"
                              name="cut_crease_type"
                              id="inlineRadio2"
                              value="rotary"
                              @blur="validateForm"
                              v-model="machine.cut_crease_type"
                            /><label class="form-label" for="inlineRadio2"
                              >Rotary</label
                            >
                          </div>
                          <div
                            class="form-check form-check-inline"
                            bis_skin_checked="1"
                          >
                            <input
                              class="form-check-input"
                              type="radio"
                              name="cut_crease_type"
                              id="inlineRadio3"
                              value="flat bed"
                              @blur="validateForm"
                              v-model="machine.cut_crease_type"
                            /><label class="form-label" for="inlineRadio3"
                              >Flat Bed</label
                            >
                          </div>
                          <p class="text-danger">
                            {{ errors.cut_crease_type }}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div class="col-12">
                      <div class="mb-3">
                        <label class="form-label">Remarks</label>
                        <textarea
                          type="number"
                          v-model="machine.remarks"
                          @blur="validateForm"
                          class="form-control"
                        ></textarea>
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
                {{ route.name == "edit-machine" ? "Update" : "Save" }}
              </span>
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>
<script setup>
  import { onMounted, ref, computed } from "vue";
  import store from "@/store";
  import { useRoute } from "vue-router";
  import { ToastNotification } from "@/core";
  import * as Yup from "yup";

  const loading = ref(false);
  const machine = ref({
    id: "",
    material_type: "",
    process: "",
    feed_type: "",
    machine_code: "",
    machine_description: "",
    max_rated_run_speed: 0,
    no_of_stations: "",
    cut_crease_type: "",
    remarks: "",
  });
  const material_types = ref([]);
  const processes = ref([]);
  const feed_types = ref([]);
  const process = ref({});
  const route = useRoute();

  const errors = ref({});

  const setProcess = (item) => {
    process.value = item;
  };

  const getMachine = async () => {
    loading.value = true;
    await store
      .dispatch("get", {
        hasRegion: true,
        endpoint: `machine/${route.params.id}`,
      })
      .then((resp) => {
        console.log("resp", resp.data);
        machine.value = resp.data;
        machine.value.process = machine.value.process_id;
        machine.value.material_type = machine.value.material_type_id;
        machine.value.machine_code = machine.value.code;
        machine.value.machine_description = machine.value.description;
        machine.value.feed_type = machine.value.feed_type_id;
        const fdp = processes.value.find(
          (item) => item.id == machine.value.process
        );
        setProcess(fdp);
      });
    loading.value = false;
  };

  const validateForm = () => {
    console.log("dkdkd");
    errors.value = {};

    if (!machine.value.material_type || machine.value.material_type == "") {
      errors.value.material_type = "Material type is required";
    }
    if (!machine.value.process || machine.value.process == "") {
      errors.value.process = "Process is required";
    }
    if (!machine.value.machine_code || machine.value.machine_code == "") {
      errors.value.machine_code = "Machine code is required";
    }
    if (
      !machine.value.machine_description ||
      machine.value.machine_description == ""
    ) {
      errors.value.machine_description = "Machine description is required";
    }

    if (
      process.value.has_feed_type &&
      (!machine.value.feed_type || machine.value.feed_type.length < 1)
    ) {
      errors.value.feed_type = "Feed type is required";
    }

    if (
      process.value.has_no_of_stations &&
      (!machine.value.no_of_stations || machine.value.no_of_stations.length < 1)
    ) {
      errors.value.no_of_stations = "Number of station is required";
    }

    if (
      process.value.has_cut_crease_type &&
      (!machine.value.cut_crease_type ||
        machine.value.cut_crease_type.length < 1)
    ) {
      errors.value.cut_crease_type = "Cut and crease type is required";
    }
  };

  const saveMachine = async () => {
    await validateForm();
    if (Object.keys(errors.value).length != 0) {
      return;
    }
    console.log("machine.value", machine.value);
    loading.value = true;
    var method = `${route.name == "edit-machine" ? "patch" : "post"}`;

    await store
      .dispatch(method, {
        hasRegion: true,
        endpoint: `machine`,
        details: machine.value,
      })
      .then(() => {
        ToastNotification(
          true,
          `${
            route.name == "edit-machine" ? "Machine updated" : "Machine saved"
          }`
        );
        loading.value = false;
        if (route.name != "edit-machine") {
          window.setTimeout(() => {
            window.location.href = "/machines";
          }, 1000);
        }
      });
  };

  const getProcesses = async () => {
    await store
      .dispatch("get", {
        hasRegion: true,
        endpoint: `processes`,
      })
      .then((resp) => {
        processes.value = resp.data.map((item) => {
          return { ...item, text: item.name };
        });
      });
  };

  const getFeedTypes = async () => {
    await store
      .dispatch("get", {
        hasRegion: false,
        endpoint: `feed-types`,
      })
      .then((resp) => {
        feed_types.value = resp.data.map((item) => {
          return { ...item, text: item.name };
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

  onMounted(async () => {
    await getProcesses();
    if (route.name == "edit-machine") {
      getMachine();
    }

    getMaterialType();
    getFeedTypes();
  });
</script>
