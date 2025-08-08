<template>
  <layout-header></layout-header>
  <layout-sidebar></layout-sidebar>
  <div class="page-wrapper">
    <div class="content">
      <div class="page-header">
        <div class="add-item d-flex">
          <div class="page-title">
            <h4 class="fw-bold">
              {{ route.name == "edit-pack-type" ? "Edit" : "Create" }}
              Pack Type
            </h4>
            <h6>
              {{ route.name == "edit-pack-type" ? "Edit" : "Create new" }}
              pack type
            </h6>
          </div>
        </div>
        <div class="page-btn mt-0">
          <router-link :to="{ name: 'pack-types' }" class="btn btn-secondary"
            ><i data-feather="arrow-left" class="me-2"></i>Back</router-link
          >
        </div>
      </div>
      <form class="add-product-form" @submit.prevent="savePackType()">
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
                          >Code<span class="text-danger ms-1">*</span></label
                        >
                        <input
                          type="text"
                          class="form-control"
                          v-model="packType.code"
                          placeholder="Code"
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
                          v-model="packType.description"
                          placeholder="Code"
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
                {{ route.name == "edit-pack-type" ? "Update" : "Save" }}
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
  const packType = ref({
    id: "",
    code: "",
    description: "",
  });
  const route = useRoute();

  const getPackType = async () => {
    loading.value = true;
    await store
      .dispatch("get", {
        hasRegion: true,
        endpoint: `pack-type/${route.params.id}`,
      })
      .then((resp) => {
        packType.value = resp.data;
        console.log("packType", resp);
      });
    loading.value = false;
  };

  const savePackType = async () => {
    console.log("packType.value", packType.value);
    loading.value = true;
    var method = `${route.name == "edit-pack-type" ? "patch" : "post"}`;
    await store
      .dispatch(method, {
        hasRegion: true,
        endpoint: `pack-type`,
        details: packType.value,
      })
      .then(() => {
        ToastNotification(
          true,
          `${
            route.name == "edit-pack-type"
              ? "Pack type updated"
              : "Pack type saved"
          }`
        );
        loading.value = false;

        if (route.name != "edit-pack-type") {
          window.setTimeout(() => {
            window.location.href = "/master-setup/pack-types";
          }, 1000);
        }
      });
  };

  onMounted(() => {
    console.log(route);
    if (route.name == "edit-pack-type") {
      getPackType();
    }
  });
</script>
