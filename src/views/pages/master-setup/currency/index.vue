<template>
  <layout-header></layout-header>
  <layout-sidebar></layout-sidebar>
  <div class="page-wrapper">
    <div class="content">
      <div class="page-header">
        <div class="add-item d-flex">
          <div class="page-title">
            <h4>Currencies</h4>
          </div>
        </div>
        <ul class="table-top-head"></ul>
      </div>

      <!-- /product list -->
      <div class="card table-list-card">
        <div class="card-body">
          <div class="table-top">
            <div></div>
            <div>
              <div class="search-set">
                <div class="search-input">
                  <input
                    type="text"
                    placeholder="Search"
                    class="dark-input"
                    v-model="search"
                  />
                </div>
                <button class="btn btn-primary mt-0" @click="getCurrencies()">
                  Search
                </button>
              </div>
            </div>
          </div>
          <div class="table-responsive">
            <a-table
              class="table datanew"
              :columns="columns"
              :data-source="currencies"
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
</template>
<script>
  import { onMounted, ref } from "vue";
  import store from "@/store";

  export default {
    data() {},
    methods: {},

    setup() {
      const search = ref("");
      const loading = ref(false);
      const currencies = ref([]);
      const pagination = ref({ pageSize: 20, current: 1, total: 1 });
      const columns = [
        {
          title: "Code",
          dataIndex: "code",
        },
        {
          title: "Description",
          dataIndex: "description",
        },
        {
          title: "Symbol",
          dataIndex: "symbol",
        },
        // {
        //   title: "Action",
        //   key: "action",
        // },
      ];

      const getCurrencies = async (page = 1) => {
        loading.value = true;
        await store
          .dispatch("get", {
            hasRegion: true,
            endpoint: `currencies?search=${search.value}&page=${page}`,
          })
          .then((resp) => {
            currencies.value = resp.data.data;
            pagination.value = {
              pageSize: resp.data.per_page,
              current: resp.data.current_page,
              total: resp.data.total,
            };
            console.log("currencies", currencies.value);
          });
        loading.value = false;
      };

      const handlePageChange = (pag, filters, sorter) => {
        console.log("pag", pag);
        console.log("filters", filters);
        console.log("sorter", sorter);
        getCurrencies(pag.current);
      };

      onMounted(() => {
        getCurrencies();
      });

      return {
        currencies,
        loading,
        pagination,
        handlePageChange,
        search,
        getCurrencies,
        columns,
      };
    },
  };
</script>
