<template>
  <layout-header></layout-header>
  <layout-sidebar></layout-sidebar>
  <div class="page-wrapper">
    <div class="content">
      <div class="page-header">
        <div class="add-item d-flex">
          <div class="page-title">
            <h4>Foils</h4>
          </div>
        </div>
        <ul class="table-top-head"></ul>
        <div class="page-btn">
          <router-link :to="{ name: 'create-foil' }" class="btn btn-added"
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
            <!--<div>
               <div class="search-set">
                <div class="search-input">
                  <select
                    v-model="filter.material_type"
                    class="form-control"
                    placeholder="Material type"
                  >
                    <option value="" selected>Filter by material type</option>
                    <option value="Printed Packaging">Printed Packaging</option>
                  </select>
                </div>
                <div class="search-input">
                  <select v-model="filter.process" class="form-control">
                    <option value="" selected>Filter by process</option>
                    <option value="Embossing, Cutting & Creasing">
                      Embossing, Cutting & Creasing
                    </option>
                    <option value="Gravure Printing">Gravure Printing</option>
                    <option value="Offline Varnishing">
                      Offline Varnishing
                    </option>
                    <option value="Offset Printing">Offset Printing</option>
                    <option value="Sheeting">Sheeting</option>
                    <option value="Slitting">Slitting</option>
                  </select>
                </div>
                <div class="search-input">
                  <input
                    type="text"
                    placeholder="Description"
                    class="dark-input"
                    v-model="filter.description"
                  />
                </div>
                <button class="btn btn-primary mt-0" @click="getFolios()">
                  Filter
                </button>
              </div>
            </div> -->
          </div>
          <div class="table-responsive">
            <a-table
              class="table datanew"
              :columns="columns"
              :data-source="folios"
              :pagination="pagination"
              :loading="loading"
              @change="handlePageChange"
            >
              <template #bodyCell="{ column, record }">
                <template
                  v-if="column.dataIndex === 'foil_cost_delivered_duty_paid'"
                >
                  <td>
                    {{ formatAmount(record.foil_cost_delivered_duty_paid) }}
                  </td>
                </template>
                <template v-if="column.key === 'action'">
                  <td class="action-table-data">
                    <div class="edit-delete-action">
                      <a
                        class="me-2 p-2 mb-0"
                        :href="`/raw-material/foil/${record.id}/edit`"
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
  <deleteModal :title="'Delete Foil'" @delete="deleteItem"></deleteModal>
</template>
<script setup>
  import { onMounted, ref } from "vue";
  import store from "@/store";
  import { formatAmount } from "@/core/helper";
  import deleteModal from "@/components/modal/deleteModal.vue";
  import { ToastNotification } from "@/core";

  const search = ref("");
  const loading = ref(false);
  const folios = ref([]);
  const single = ref({});
  const pagination = ref({ pageSize: 20, current: 1, total: 1 });
  const columns = [
    {
      title: "Material Type",
      dataIndex: "material_type",
      customRender: ({ text }) => text?.name || "-",
    },
    {
      title: "Supplier Site",
      dataIndex: "supplier_site",
      customRender: ({ text }) => text?.name || "-",
    },
    {
      title: "Foil Grade",
      dataIndex: "foil_grade",
      customRender: ({ text }) => text?.name || "-",
    },
    {
      title: "Foil Supplier",
      dataIndex: "foil_supplier",
      customRender: ({ text }) => text?.name || "-",
    },
    {
      title: "Currency",
      dataIndex: "currency",
      customRender: ({ text }) => text?.code || "-",
    },
    {
      title: "Foil Cost Delivered Duty Paid",
      dataIndex: "foil_cost_delivered_duty_paid",
    },
    {
      title: "Action",
      key: "action",
    },
  ];

  const setData = (item) => {
    single.value = item;
  };

  const deleteItem = async () => {
    await store
      .dispatch("post", {
        hasRegion: true,
        endpoint: `foil/delete`,
        details: { foil: single.value.id },
      })
      .then(() => {
        ToastNotification(true, `Foil deleted`);
        window.setTimeout(() => {
          window.location.reload();
        }, 1000);
      });
  };

  const getFolios = async (page = 1) => {
    loading.value = true;
    await store
      .dispatch("get", {
        hasRegion: true,
        endpoint: `foils?page=${page}`,
      })
      .then((resp) => {
        folios.value = resp.data.data;
        pagination.value = {
          pageSize: resp.data.per_page,
          current: resp.data.current_page,
          total: resp.data.total,
        };
      });
    loading.value = false;
  };

  const handlePageChange = (pag) => {
    getFolios(pag.current);
  };

  const deleteFolio = async (item) => {
    await store
      .dispatch("del", {
        hasRegion: true,
        endpoint: `folios`,
        details: { folio: item.id },
      })
      .then((resp) => {
        ToastNotification(true, `Folio deleted`);
        window.setTimeout(() => {
          window.location.reload();
        }, 1500);
      });
  };

  onMounted(() => {
    getFolios();
  });
</script>
