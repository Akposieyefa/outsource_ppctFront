<template>
  <layout-header></layout-header>
  <layout-sidebar></layout-sidebar>
  <div class="page-wrapper">
    <div class="content">
      <div class="page-header">
        <div class="add-item d-flex">
          <div class="page-title">
            <h4 class="fw-bold">
              {{ route.name == "edit-packaging-quantity" ? "Edit" : "Create" }}
              Packaging Quantity
            </h4>
            <h6>
              {{
                route.name == "edit-packaging-quantity" ? "Edit" : "Create new"
              }}
              packaging quantity
            </h6>
          </div>
        </div>
        <div class="page-btn mt-0">
          <router-link
            :to="{ name: 'packaging-quantities' }"
            class="btn btn-secondary"
            ><i data-feather="arrow-left" class="me-2"></i>Back</router-link
          >
        </div>
      </div>
      <form class="add-product-form" @submit.prevent="saveQty()">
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
                        <vue-select
                          :options="material_groups"
                          v-model="p_quantity.material_group"
                          @select="setUoms"
                          placeholder="Select material group"
                        />
                      </div>
                    </div>
                    <div class="col-sm-6 col-12">
                      <div class="mb-3">
                        <label class="form-label"
                          >UOM<span class="text-danger ms-1">*</span></label
                        >
                        <vue-select
                          :options="uoms"
                          v-model="p_quantity.uom"
                          placeholder="Select UOM"
                        />
                      </div>
                    </div>
                  </div>
                  <div class="row">
                    <div class="col-sm-6 col-12">
                      <div class="mb-3">
                        <label class="form-label"
                          >Quantity<span class="text-danger ms-1"
                            >*</span
                          ></label
                        >
                        <div class="d-flex align-items-center">
                          <input
                            type="number"
                            v-model="p_quantity.quantity"
                            class="form-control"
                          />
                          <p v-if="uom" class="ms-2" style="width: 12em">
                            {{ uom.code }} Per Pallet
                          </p>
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
                  route.name == "edit-packaging-quantity" ? "Update" : "Save"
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
  const p_quantity = ref({
    id: "",
    material_group: "",
    uom: "",
    quantity: "",
  });
  const uom = ref(null);
  const material_groups = ref([]);
  const uoms = ref([]);
  const route = useRoute();

  const getPackagingQuantity = async () => {
    loading.value = true;
    await store
      .dispatch("get", {
        hasRegion: true,
        endpoint: `packaging-quantity/${route.params.id}`,
      })
      .then((resp) => {
        p_quantity.value = resp.data;
        p_quantity.value.uom = p_quantity.value.uom_id;
        p_quantity.value.material_group = p_quantity.value.material_group_id;
        const fd = material_groups.value.find(
          (item) => item.id == p_quantity.value.material_group
        );
        setUoms(fd);
      });
    loading.value = false;
  };

  const saveQty = async () => {
    loading.value = true;
    var method = `${
      route.name == "edit-packaging-quantity" ? "patch" : "post"
    }`;
    await store
      .dispatch(method, {
        hasRegion: true,
        endpoint: `packaging-quantity`,
        details: p_quantity.value,
      })
      .then((resp) => {
        ToastNotification(
          true,
          `${
            route.name == "edit-packaging-quantity"
              ? "Packaging quantity updated"
              : "Packaging quantity saved"
          }`
        );
        loading.value = false;
        window.setTimeout(() => {
          window.location.href = "/master-setup/packaging-quantities";
        }, 1000);
      });
  };

  const setUoms = (item) => {
    uoms.value = item.uoms.map((item) => {
      return { ...item, text: item.code };
    });
    if (route.name == "edit-packaging-quantity") {
    } else {
      uom.value = uoms.value[0];
      p_quantity.value.uom = uom.value.id;
    }
  };

  const getMaterialGroups = async () => {
    await store
      .dispatch("get", {
        hasRegion: false,
        endpoint: `material-groups?hasUom=true`,
      })
      .then((resp) => {
        material_groups.value = resp.data.map((item) => {
          return { ...item, text: item.name };
        });
      });
  };

  onMounted(async () => {
    console.log(route);

    await getMaterialGroups();
    if (route.name == "edit-packaging-quantity") {
      getPackagingQuantity();
    }
  });
</script>
