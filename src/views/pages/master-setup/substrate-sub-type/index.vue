<template>
  <layout-header></layout-header>
  <layout-sidebar></layout-sidebar>
  <div class="page-wrapper exchange-rates">
    <div class="content">
      <div class="page-header">
        <div class="add-item d-flex">
          <div class="page-title">
            <h4>Substrate Sub Type</h4>
          </div>
        </div>
        <ul class="table-top-head"></ul>
        <div class="page-btn">
          <router-link
            :to="{ name: 'create-substrate-sub-type' }"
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
                    :options="material_types"
                    name="code"
                    v-model="filter.material_type"
                    placeholder="Material type"
                  />
                </div>
                <div class="search-input">
                  <vue-select
                    :options="processes"
                    name="code"
                    v-model="filter.process"
                    placeholder="Process"
                  />
                </div>
                <div class="search-input">
                  <vue-select
                    :options="main_types"
                    name="code"
                    v-model="filter.main_type"
                    placeholder="Main Type"
                  />
                </div>
                <div class="search-input">
                  <vue-select
                    :options="suppliers"
                    name="code"
                    v-model="filter.supplier"
                    placeholder="Supplier"
                  />
                </div>
                <div class="search-input">
                  <input
                    type="text"
                    class="form-control"
                    placeholder="Description"
                    v-model="filter.description"
                  />
                </div>
                <button
                  class="btn btn-primary mt-0 rounded-2"
                  @click="getSubstrate()"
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
              :data-source="substrates"
              :pagination="pagination"
              :loading="loading"
              @change="handlePageChange"
            >
              <template #bodyCell="{ column, record }">
                <template v-if="column.dataIndex === 'waste_supplier_factor'">
                  <td>{{ formatAmount(record.waste_supplier_factor) }}</td>
                </template>

                <template v-if="column.key === 'action'">
                  <td class="action-table-data">
                    <div class="edit-delete-action">
                      <a
                        class="me-2 p-2 mb-0"
                        :href="`/master-setup/substrate-sub-type/${record.id}/edit`"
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
    :title="'Delete Substrate Sub Type'"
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
      title: "Material Type",
      dataIndex: "material_type",
      customRender: ({ text }) => text?.name || "-",
    },
    {
      title: "Production Type",
      dataIndex: "production_type",
      customRender: ({ text }) => text?.name || "-",
    },
    {
      title: "Process",
      dataIndex: "process",
      customRender: ({ text }) => text?.name || "-",
    },
    {
      title: "Main type",
      dataIndex: "main_type",
      customRender: ({ text }) => text?.name || "-",
    },
    {
      title: "Code",
      dataIndex: "code",
    },
    {
      title: "Description",
      dataIndex: "description",
    },
    {
      title: "Supplier",
      dataIndex: "supplier",
      customRender: ({ text }) => text?.name || "-",
    },
    {
      title: "Waste Multiplier Factor",
      dataIndex: "waste_multiplier_factor",
    },
    {
      title: "Action",
      key: "action",
    },
  ];

  const filter = ref({
    material_type: "",
    process: "",
    main_type: "",
    supplier: "",
    description: "",
  });
  const loading = ref(false);
  const substrates = ref([]);
  const material_types = ref([]);
  const predata = ref({});
  const processes = ref([]);
  const main_types = ref([]);
  const suppliers = ref([]);
  const pagination = ref({ pageSize: 20, current: 1, total: 1 });
  const single = ref({});

  const setData = (item) => {
    single.value = item;
  };

  const getSubstrate = async (page = 1) => {
    loading.value = true;
    var hd = {
      hasRegion: true,
      endpoint: `substrate-sub-types?material_type=${filter.value.material_type}&production_type=${filter.value.production_type}&process=${filter.value.process}&supplier=${filter.value.supplier}&description=${filter.value.description}&page=${page}`,
    };
    await store.dispatch("get", hd).then((resp) => {
      substrates.value = resp.data.data;
      pagination.value = {
        pageSize: resp.data.per_page,
        current: resp.data.current_page,
        total: resp.data.total,
      };
    });
    loading.value = false;
  };

  const getPreData = async () => {
    await store
      .dispatch("get", {
        hasRegion: true,
        endpoint: `get-substrate-sub-type-predata`,
      })
      .then((resp) => {
        predata.value = resp.data;
        processes.value = resp.data.processes.map((item) => {
          return { ...item, text: `${item.name}` };
        });
        material_types.value = resp.data.material_types.map((item) => {
          return { ...item, text: item.name };
        });
        main_types.value = resp.data.main_types.map((item) => {
          return { ...item, text: `${item.name}` };
        });
        suppliers.value = resp.data.suppliers.map((item) => {
          return { ...item, text: `${item.name}` };
        });
        console.log("respcc", resp.data);
      });
  };

  const handlePageChange = (pag) => {
    getSubstrate(pag.current);
  };

  const deleteItem = async () => {
    await store
      .dispatch("post", {
        hasRegion: true,
        endpoint: `substrate-sub-type/delete`,
        details: { profile: single.value.id },
      })
      .then(() => {
        ToastNotification(true, `Substrate sub type deleted`);
        window.setTimeout(() => {
          window.location.reload();
        }, 1000);
      });
  };

  onMounted(() => {
    getSubstrate();
    getPreData();
  });
</script>
<style>
  .exchange-rates .select2-container {
    min-width: 12em !important;
  }
</style>
