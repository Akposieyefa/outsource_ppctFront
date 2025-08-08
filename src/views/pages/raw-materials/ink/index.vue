<template>
  <layout-header></layout-header>
  <layout-sidebar></layout-sidebar>
  <div class="page-wrapper">
    <div class="content">
      <div class="page-header">
        <div class="add-item d-flex">
          <div class="page-title">
            <h4>Ink</h4>
          </div>
        </div>
        <ul class="table-top-head"></ul>
        <div class="page-btn">
          <a
            href="javascript:void(0);"
            class="btn btn-added"
            data-bs-toggle="modal"
            data-bs-target="#add-units"
            @click="setFoil(null)"
            ><vue-feather type="plus-circle" class="me-2"></vue-feather> Create
            New
          </a>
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
            </div>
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
                <template v-if="column.key === 'action'">
                  <td class="action-table-data">
                    <div class="edit-delete-action">
                      <a
                        class="me-2 p-2 mb-0"
                        data-bs-toggle="modal"
                        data-bs-target="#add-units"
                        @click="setFoil(record)"
                      >
                        <i data-feather="edit" class="feather-edit"></i>
                      </a>
                      <a
                        class="me-3 confirm-text p-2 mb-0"
                        href="javascript:void(0);"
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
  <createOrEdit :folio="folio"></createOrEdit>
</template>
<script>
  import { onMounted, ref } from "vue";
  import createOrEdit from "./createOrEdit.vue";
  import store from "@/store";
  export default {
    components: {
      createOrEdit,
    },
    methods: {},

    setup() {
      const search = ref("");
      const filter = ref({
        description: "",
        process: "",
        material_type: "",
      });
      const loading = ref(false);
      const folios = ref([
        {
          material_type: "Printed Packaging",
          ink_code: "ink_code",
          ink_description: "ink_description",
          legacy_supplier_remark: "legacy_supplier_remark",
          supplier_site: "GPI Russia St Petes",
          manufacturer: "manufacturer",
          manufacturer_location: "manufacturer_location",
          currency: "currency",
          final_price: "final_price",
          status: "status",
        },
      ]);
      const folio = ref();
      const pagination = ref({ pageSize: 20, current: 1, total: 1 });
      const columns = [
        {
          title: "Material Type",
          dataIndex: "material_type",
        },
        {
          title: "Ink Code",
          dataIndex: "ink_code",
        },
        {
          title: "Ink Description",
          dataIndex: "ink_description",
        },
        {
          title: "Legacy Supplier Remark",
          dataIndex: "legacy_supplier_remark",
        },
        {
          title: "Supplier Site",
          dataIndex: "supplier_site",
        },
        {
          title: "Manufacturer",
          dataIndex: "manufacturer",
        },
        {
          title: "Manufacturer Location",
          dataIndex: "manufacturer_location",
        },
        {
          title: "Currency",
          dataIndex: "currency",
        },
        {
          title: "Final Price/Kg",
          dataIndex: "final_price",
        },
        {
          title: "Status",
          dataIndex: "status",
        },
        {
          title: "Action",
          key: "action",
        },
      ];

      const setFoil = (item) => {
        folio.value = item;
      };

      const getFolios = async (page = 1) => {
        loading.value = true;
        await store
          .dispatch("get", {
            hasRegion: true,
            endpoint: `folios?process=${filter.value.process}&material_type=${filter.value.material_type}&description=${filter.value.description}&page=${page}`,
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

      const handlePageChange = (pag, filters, sorter) => {
        // console.log("pag", pag);
        // console.log("filters", filters);
        // console.log("sorter", sorter);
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
        // getFolios();
      });

      return {
        folios,
        loading,
        pagination,
        handlePageChange,
        search,
        getFolios,
        folio,
        setFoil,
        deleteFolio,
        columns,
        filter,
      };
    },
  };
</script>
