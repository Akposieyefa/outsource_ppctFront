<template>
  <layout-header></layout-header>
  <layout-sidebar></layout-sidebar>
  <div class="page-wrapper exchange-rates">
    <div class="content">
      <div class="page-header">
        <div class="add-item d-flex">
          <div class="page-title">
            <h4>Exchange Rates</h4>
          </div>
        </div>
        <ul class="table-top-head"></ul>
        <div class="page-btn">
          <router-link
            :to="{ name: 'create-exchange-rate' }"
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
                    :options="currencies"
                    name="code"
                    v-model="filter.currency"
                    placeholder="Currency"
                  />
                </div>
                <button
                  class="btn btn-primary mt-0 rounded-2"
                  @click="getExchangeRates()"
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
              :data-source="rates"
              :pagination="pagination"
              :loading="loading"
              @change="handlePageChange"
            >
              <template #bodyCell="{ column, record }">
                <template v-if="column.dataIndex === 'date_from'">
                  <td>{{ formateDate(record.date_from) }}</td>
                </template>
                <template v-if="column.dataIndex === 'date_to'">
                  <td>{{ formateDate(record.date_to) }}</td>
                </template>

                <template v-if="column.key === 'action'">
                  <td class="action-table-data">
                    <div class="edit-delete-action">
                      <a
                        class="me-2 p-2 mb-0"
                        :href="`/master-setup/exchange-rate/${record.id}/edit`"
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
    :title="'Delete Exchange Rate'"
    @delete="deleteItem"
  ></deleteModal>
</template>
<script setup>
  import { onMounted, ref } from "vue";
  import store from "@/store";
  import { formateDate } from "@/core/helper";
  import deleteModal from "@/components/modal/deleteModal.vue";
  import { ToastNotification } from "@/core";

  const columns = [
    {
      title: "Material Type",
      dataIndex: "material_type",
      customRender: ({ text }) => text?.name || "-",
    },
    {
      title: "Currency",
      dataIndex: "currency",
      customRender: ({ text }) => `${text?.description} (${text?.code})` || "-",
    },
    {
      title: "Date From",
      dataIndex: "date_from",
    },
    {
      title: "Date To",
      dataIndex: "date_to",
    },
    {
      title: "Rate",
      dataIndex: "rate",
    },
    {
      title: "Action",
      key: "action",
    },
  ];

  const filter = ref({
    currency: "",
    material: "",
  });
  const loading = ref(false);
  const rates = ref([]);
  const currencies = ref([]);
  const material_types = ref([]);
  const pagination = ref({ pageSize: 20, current: 1, total: 1 });
  const single = ref({});

  const setData = (item) => {
    single.value = item;
  };

  const getExchangeRates = async (page = 1) => {
    loading.value = true;
    await store
      .dispatch("get", {
        hasRegion: true,
        endpoint: `exchange-rates?currency=${filter.value.currency}&material=${filter.value.material}&page=${page}`,
      })
      .then((resp) => {
        rates.value = resp.data.data;
        pagination.value = {
          pageSize: resp.data.per_page,
          current: resp.data.current_page,
          total: resp.data.total,
        };
      });
    loading.value = false;
  };

  const getCurrencies = async () => {
    await store
      .dispatch("get", {
        hasRegion: true,
        endpoint: `get-all-currencies`,
      })
      .then((resp) => {
        currencies.value = resp.data.map((item) => {
          return { ...item, text: item.code };
        });
      });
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

  const handlePageChange = (pag, filters, sorter) => {
    getExchangeRates(pag.current);
  };

  const deleteItem = async () => {
    await store
      .dispatch("post", {
        hasRegion: true,
        endpoint: `exchange-rate/delete`,
        details: { exchange_rate: single.value.id },
      })
      .then(() => {
        ToastNotification(true, `Exchange rate deleted`);
        window.setTimeout(() => {
          window.location.reload();
        }, 1500);
      });
  };

  onMounted(() => {
    getExchangeRates();
    getCurrencies();
    getMaterialType();
  });
</script>
<style>
  .exchange-rates .select2-container {
    min-width: 12em !important;
  }
</style>
