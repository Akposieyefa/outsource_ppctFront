<template>
  <layout-header></layout-header>
  <layout-sidebar></layout-sidebar>
  <div class="page-wrapper">
    <div class="content">
      <div class="page-header">
        <div class="add-item d-flex">
          <div class="page-title">
            <h4 class="fw-bold">
              {{ route.name == "edit-cigarette-pack-size" ? "Edit" : "Create" }}
              Cigarette Pack Size
            </h4>
            <h6 v-if="route.name != 'edit-cigarette-pack-size'">
              Create new cigarette pack size
            </h6>
          </div>
        </div>
        <div class="page-btn mt-0">
          <router-link
            :to="{ name: 'cigarette-pack-sizes' }"
            class="btn btn-secondary"
            ><i data-feather="arrow-left" class="me-2"></i>Back</router-link
          >
        </div>
      </div>
      <Form @submit="onSubmit" :validation-schema="schema" v-slot="{ errors }">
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
                          >Material Group<span class="text-danger ms-1"
                            >*</span
                          ></label
                        >
                        <Field
                          name="material_group"
                          v-slot="{ field, errors }"
                          v-model="payload.material_group"
                        >
                          <select
                            v-bind="field"
                            class="form-control"
                            :class="{ 'is-invalid': errors.length }"
                          >
                            <option value="" disabled>
                              Select a material group
                            </option>
                            <option
                              v-for="group in material_groups"
                              :key="group.id"
                              :value="group.id"
                            >
                              {{ group.name }}
                            </option>
                          </select>

                          <div class="invalid-feedback" v-if="errors.length">
                            {{ errors.material_group }}
                          </div>
                        </Field>

                        <div class="invalid-feedback">
                          {{ errors.material_group }}
                        </div>
                      </div>
                    </div>
                    <div class="col-sm-6 col-12">
                      <div class="mb-3">
                        <label class="form-label"
                          >Size<span class="text-danger ms-1">*</span></label
                        >
                        <Field
                          name="size"
                          type="number"
                          v-model="payload.size"
                          min="0"
                          class="form-control"
                          :class="{ 'is-invalid': errors.size }"
                        />
                        <div class="invalid-feedback">{{ errors.size }}</div>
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
                  route.name == "edit-cigarette-pack-size" ? "Update" : "Save"
                }}
              </span>
            </button>
          </div>
        </div>
      </Form>
    </div>
  </div>
</template>
<script setup>
  import { onMounted, ref } from "vue";
  import store from "@/store";
  import { Form, Field } from "vee-validate";
  import * as Yup from "yup";
  import { useRoute } from "vue-router";
  import { ToastNotification } from "@/core";

  const schema = Yup.object().shape({
    size: Yup.string().required("Size is required"),
    material_group: Yup.string().required("Material group is required"),
  });
  const payload = ref({
    id: "",
    material_group: "",
    size: "",
  });
  const loading = ref(false);
  const loaded = ref(false);
  const material_groups = ref([]);

  const route = useRoute();

  const onSubmit = async () => {
    loading.value = true;
    var method = route.name == "edit-cigarette-pack-size" ? "patch" : "post";
    console.log("method", method);
    await store
      .dispatch(method, {
        hasRegion: true,
        endpoint: "cigarette-pack-size",
        details: payload.value,
      })
      .then((resp) => {
        loading.value = false;
        ToastNotification(
          true,
          `Cigarette pack size ${
            route.name == "edit-cigarette-pack-size" ? "updated" : "added"
          }`
        );
        window.setTimeout(() => {
          window.location.reload();
        }, 1000);
      })
      .catch(() => {
        loading.value = false;
      });
  };

  const getMaterialGroup = async () => {
    loading.value = true;
    await store
      .dispatch("get", {
        hasRegion: false,
        endpoint: `material-groups`,
      })
      .then((resp) => {
        loaded.value = true;
        material_groups.value = resp.data;
        console.log("material_groups", material_groups.value);
      });
    loading.value = false;
  };

  const getSingleItem = async () => {
    loading.value = true;
    await store
      .dispatch("get", {
        hasRegion: true,
        endpoint: `cigarette-pack-size/${route.params.id}`,
      })
      .then((resp) => {
        payload.value.id = resp.data.id;
        payload.value.material_group = resp.data.material_group_id;
        payload.value.size = resp.data.cigarette_pack_size;
        console.log("rate", resp);
      });
    loading.value = false;
  };

  onMounted(() => {
    console.log(route);
    if (route.name == "edit-cigarette-pack-size") {
      getSingleItem();
    }
    getMaterialGroup();
  });
</script>
