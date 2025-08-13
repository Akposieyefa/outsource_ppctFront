<template>
  <layout-header></layout-header>
  <layout-sidebar></layout-sidebar>
  <div class="page-wrapper exchange-rates">
    <div class="content">
      <div class="page-header">
        <div class="add-item d-flex">
          <div class="page-title">
            <h4>Machine</h4>
          </div>
        </div>
        <ul class="table-top-head"></ul>
        <div class="page-btn">
          <router-link class="btn btn-added" :to="{ name: 'create-machine' }"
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
                  <input
                    type="text"
                    placeholder="Description"
                    class="dark-input"
                    v-model="filter.description"
                  />
                </div>
                <button class="btn btn-primary mt-0" @click="getMachines()">
                  Filter
                </button>
              </div>
            </div>
          </div>
          <div class="table-responsive">
            <a-table
              class="table datanew"
              :columns="columns"
              :data-source="machines"
              :pagination="pagination"
              :loading="loading"
              @change="handlePageChange"
            >
              <template #bodyCell="{ column, record }">
                <template v-if="column.key === 'max_rated_run_speed'">{{
                  formatAmount(record.max_rated_run_speed)
                }}</template>
                <template v-if="column.key === 'action'">
                  <td class="action-table-data">
                    <div class="edit-delete-action">
                      <a
                        class="me-2 p-2 mb-0"
                        :href="`/machine/${record.id}/edit`"
                        @click="setMachine(record)"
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
  <deleteModal :title="'Delete Machine'" @delete="deleteItem"></deleteModal>
</template>
<script setup>
  import { onMounted, ref } from "vue";
  import store from "@/store";
  import { formatAmount } from "@/core";
  import deleteModal from "@/components/modal/deleteModal.vue";
  import { ToastNotification } from "@/core";

  const filter = ref({
    description: "",
    process: "",
    material_type: "",
  });
  const loading = ref(false);
  const machines = ref([]);
  const machine = ref();
  const material_types = ref([]);
  const processes = ref([]);
  const single = ref({});
  const pagination = ref({ pageSize: 20, current: 1, total: 1 });
  const columns = [
    {
      title: "Material Type",
      dataIndex: "material_type",
      customRender: ({ text }) => text?.name || "-",
    },
    {
      title: "Process",
      dataIndex: "process",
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
      title: "Maximum Rated Run Speed",
      key: "max_rated_run_speed",
    },
    {
      title: "Action",
      key: "action",
    },
  ];

  const setMachine = (item) => {
    machine.value = item;
  };

  const setData = (item) => {
    single.value = item;
  };

  const getMachines = async (page = 1) => {
    loading.value = true;
    await store
      .dispatch("get", {
        hasRegion: true,
        endpoint: `machines?process=${filter.value.process}&material_type=${filter.value.material_type}&description=${filter.value.description}&page=${page}`,
      })
      .then((resp) => {
        machines.value = resp.data.data;
        pagination.value = {
          pageSize: resp.data.per_page,
          current: resp.data.current_page,
          total: resp.data.total,
        };
      });
    loading.value = false;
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

  const handlePageChange = (pag, filters, sorter) => {
    getMachines(pag.current);
  };

  const deleteItem = async () => {
    await store
      .dispatch("post", {
        hasRegion: true,
        endpoint: `machine/delete`,
        details: { machine: single.value.id },
      })
      .then((resp) => {
        ToastNotification(true, `Machine deleted`);
        window.setTimeout(() => {
          window.location.reload();
        }, 1500);
      });
  };

  onMounted(() => {
    getMachines();
    getMaterialType();
    getProcesses();
  });
</script>
