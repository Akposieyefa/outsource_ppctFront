<template>
  <layout-header></layout-header>
  <layout-sidebar></layout-sidebar>
  <div class="page-wrapper exchange-rates">
    <div class="content">
      <div class="page-header">
        <div class="add-item d-flex">
          <div class="page-title">
            <h4>Packaging Quantity (Max)</h4>
          </div>
        </div>
        <ul class="table-top-head"></ul>
        <div class="page-btn">
          <router-link
            :to="{ name: 'create-packaging-quantity' }"
            class="btn btn-added"
            ><vue-feather type="plus-circle" class="me-2"></vue-feather> Create
            New
          </router-link>
        </div>
      </div>

      <!-- /product list -->
      <div class="card table-list-card">
        <div class="card-body">
          <div class="table-top">
            <div></div>
            <div>
              <div class="search-set">
                <div class="search-input">
                  <vue-select
                    :options="material_groups"
                    name="code"
                    v-model="filter.material_group"
                    @select="setUom"
                    placeholder="Material group"
                  />
                </div>
                <div class="search-input">
                  <vue-select
                    :options="uoms"
                    name="code"
                    v-model="filter.uom"
                    placeholder="UOM"
                  />
                </div>
                <button
                  class="btn btn-primary mt-0 rounded-2"
                  @click="getPackagingQuantity()"
                >
                  Filter
                </button>
              </div>
            </div>
          </div>
          <div class="table-responsive">
            <a-table
              class="table datanew"
              :columns="columns"
              :data-source="quantities"
              :pagination="pagination"
              :loading="loading"
              @change="handlePageChange"
            >
              <template #bodyCell="{ column, record }">
                <template v-if="column.key === 'quantity'">
                  {{ formatAmount(record.quantity) }}
                </template>
                <template v-if="column.key === 'action'">
                  <td class="action-table-data">
                    <div class="edit-delete-action">
                      <a
                        class="me-2 p-2 mb-0"
                        :href="`/master-setup/packaging-quantity/${record.id}/edit`"
                      >
                        <i data-feather="edit" class="feather-edit"></i>
                      </a>
                      <a
                        class="me-3 confirm-text p-2 mb-0"
                        href="javascript:void(0);"
                        data-bs-toggle="modal"
                        data-bs-target="#delete-modal"
                        @click="setData(record)"
                      >
                        <i data-feather="trash-2" class="feather-trash-2"></i>
                      </a>
                    </div>
                  </td>
                </template>
              </template>
            </a-table>
          </div>
        </div>
      </div>
      <!-- /product list -->
    </div>
  </div>
  <deleteModal
    :title="'Delete Packaging Quantity'"
    @delete="deleteItem"
  ></deleteModal>
</template>
<script setup>
  import { onMounted, ref } from "vue";
  import store from "@/store";
  import { formatAmount } from "@/core/helper";
  import deleteModal from "@/components/modal/deleteModal.vue";
  import { ToastNotification } from "@/core";

  const columns = [
    {
      title: "Material Group",
      dataIndex: "material_group",
      customRender: ({ text }) => text?.name || "-",
    },
    {
      title: "UOM",
      dataIndex: "uom",
      customRender: ({ text }) => `${text?.code}` || "-",
    },
    {
      title: "Quantity",
      key: "quantity",
    },
    {
      title: "Action",
      key: "action",
    },
  ];

  const filter = ref({
    material_group: "",
    uom: "",
  });
  const loading = ref(false);
  const quantities = ref([]);
  const uoms = ref([]);
  const material_groups = ref([]);
  const pagination = ref({ pageSize: 20, current: 1, total: 1 });
  const single = ref({});

  const setData = (item) => {
    single.value = item;
  };

  const setUom = (item) => {
    uoms.value = item.uoms.map((item) => {
      return { ...item, text: item.code };
    });
  };

  const getPackagingQuantity = async (page = 1) => {
    loading.value = true;
    await store
      .dispatch("get", {
        hasRegion: true,
        endpoint: `packaging-quantities?uom=${filter.value.uom}&material_group=${filter.value.material_group}&page=${page}`,
      })
      .then((resp) => {
        quantities.value = resp.data.data;
        pagination.value = {
          pageSize: resp.data.per_page,
          current: resp.data.current_page,
          total: resp.data.total,
        };
      });
    loading.value = false;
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

  const handlePageChange = (pag, filters, sorter) => {
    getPackagingQuantity(pag.current);
  };

  const deleteItem = async () => {
    await store
      .dispatch("post", {
        hasRegion: true,
        endpoint: `packaging-quantity/delete`,
        details: { packaging_quantity: single.value.id },
      })
      .then(() => {
        ToastNotification(true, `Packaging quantity deleted`);
        window.setTimeout(() => {
          window.location.reload();
        }, 1500);
      });
  };

  onMounted(() => {
    getPackagingQuantity();
    getMaterialGroups();
  });
</script>
<style>
  .exchange-rates .select2-container {
    min-width: 12em !important;
  }
</style>
