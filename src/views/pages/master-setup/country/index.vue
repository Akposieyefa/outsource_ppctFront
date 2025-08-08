<template>
  <layout-header></layout-header>
  <layout-sidebar></layout-sidebar>
  <div class="page-wrapper">
    <div class="content">
      <div class="page-header">
        <div class="add-item d-flex">
          <div class="page-title">
            <h4>Countries</h4>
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
                <button class="btn btn-primary mt-0" @click="getCountries()">
                  Search
                </button>
              </div>
            </div>
          </div>
          <div class="table-responsive">
            <a-table
              class="table datanew"
              :columns="columns"
              :data-source="countries"
              :pagination="pagination"
              :loading="loading"
              @change="handlePageChange"
            >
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
      const countries = ref([]);
      const pagination = ref({ pageSize: 20, current: 1, total: 1 });
      const columns = [
        {
          title: "Code",
          dataIndex: "code",
        },
        {
          title: "Description",
          dataIndex: "name",
        },
        // {
        //   title: "Action",
        //   key: "action",
        // },
      ];

      const getCountries = async (page = 1) => {
        loading.value = true;
        await store
          .dispatch("get", {
            hasRegion: false,
            endpoint: `countries?search=${search.value}&page=${page}`,
          })
          .then((resp) => {
            countries.value = resp.data.data;
            pagination.value = {
              pageSize: resp.data.per_page,
              current: resp.data.current_page,
              total: resp.data.total,
            };
            console.log("countries", countries.value);
          });
        loading.value = false;
      };

      const handlePageChange = (pag, filters, sorter) => {
        console.log("pag", pag);
        console.log("filters", filters);
        console.log("sorter", sorter);
        getCountries(pag.current);
      };

      onMounted(() => {
        getCountries();
      });

      return {
        countries,
        loading,
        pagination,
        handlePageChange,
        search,
        getCountries,
        columns,
      };
    },
  };
</script>
