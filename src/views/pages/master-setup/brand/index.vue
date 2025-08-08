<template>
  <layout-header></layout-header>
  <layout-sidebar></layout-sidebar>
  <div class="page-wrapper">
    <div class="content">
      <div class="page-header">
        <div class="add-item d-flex">
          <div class="page-title">
            <h4>Brands</h4>
          </div>
        </div>
        <ul class="table-top-head"></ul>
        <div class="page-btn">
          <router-link :to="{ name: 'create-brand' }" class="btn btn-added"
            ><vue-feather type="plus-circle" class="me-2"></vue-feather> Create
            Brand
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
                  <input
                    type="text"
                    placeholder="Search"
                    class="dark-input"
                    v-model="search"
                  />
                </div>
                <button class="btn btn-primary mt-0" @click="getBrands()">
                  Search
                </button>
              </div>
            </div>
          </div>
          <div class="table-responsive">
            <a-table
              class="table datanew"
              :columns="columns"
              :data-source="brands"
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
                        :href="`/master-setup/brand/${record.id}/edit`"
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
  <deleteModal :title="'Delete Brand'" @delete="deleteItem"></deleteModal>
</template>
<script setup>
  import { onMounted, ref } from "vue";
  import store from "@/store";
  import deleteModal from "@/components/modal/deleteModal.vue";
  import { ToastNotification } from "@/core";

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
      title: "Action",
      key: "action",
    },
  ];

  const search = ref("");
  const loading = ref(false);
  const brands = ref([]);
  const single = ref({});
  const pagination = ref({ pageSize: 20, current: 1, total: 1 });

  const setData = (item) => {
    single.value = item;
  };

  const getBrands = async (page = 1) => {
    loading.value = true;
    await store
      .dispatch("get", {
        hasRegion: true,
        endpoint: `brands?search=${search.value}&page=${page}`,
      })
      .then((resp) => {
        console.log(resp);
        brands.value = resp.data.data;
        pagination.value = {
          pageSize: resp.data.per_page,
          current: resp.data.current_page,
          total: resp.data.total,
        };
        console.log("brands", brands.value);
      });
    loading.value = false;
  };

  const handlePageChange = (pag, filters, sorter) => {
    console.log("pag", pag);
    console.log("filters", filters);
    console.log("sorter", sorter);
    getBrands(pag.current);
  };

  const deleteItem = async () => {
    await store
      .dispatch("post", {
        hasRegion: true,
        endpoint: `brand/delete`,
        details: { brand: single.value.id },
      })
      .then(() => {
        ToastNotification(true, `Brand deleted`);
        window.setTimeout(() => {
          window.location.reload();
        }, 1000);
      });
  };

  onMounted(() => {
    getBrands();
  });
</script>
