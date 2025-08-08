<template>
  <layout-header></layout-header>
  <layout-sidebar></layout-sidebar>
  <div class="page-wrapper">
    <div class="content">
      <div class="page-header">
        <div class="add-item d-flex">
          <div class="page-title">
            <h4>Cigarette Pack Size</h4>
          </div>
        </div>
        <ul class="table-top-head"></ul>
        <div class="page-btn">
          <router-link
            :to="{ name: 'create-cigarette-pack-size' }"
            class="btn btn-added"
            ><vue-feather type="plus-circle" class="me-2"></vue-feather> Create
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
                  <!-- <input
                    type="text"
                    placeholder="Search"
                    class="dark-input"
                    v-model="search"
                  /> -->
                  <select v-model="material_group" class="form-control">
                    <option value="" disabled>Select a material group</option>
                    <option
                      v-for="group in material_groups"
                      :key="group.id"
                      :value="group.id"
                    >
                      {{ group.name }}
                    </option>
                  </select>
                </div>
                <button class="btn btn-primary mt-0" @click="getCPS()">
                  Search
                </button>
              </div>
            </div>
          </div>
          <div class="table-responsive">
            <a-table
              class="table datanew"
              :columns="columns"
              :data-source="cps"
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
                        :href="`/master-setup/cigarette-pack-size/${record.id}/edit`"
                      >
                        <i data-feather="edit" class="feather-edit"></i>
                      </a>
                      <a
                        class="me-3 confirm-text p-2 mb-0"
                        href="javascript:void(0);"
                        data-bs-toggle="modal"
                        data-bs-target="#delete-modal"
                        @click="setItem(record)"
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
    :title="'Delete Cigarette Pack Size'"
    @delete="deleteItem"
  ></deleteModal>
</template>
<script setup>
  import { onMounted, ref } from "vue";
  import store from "@/store";
  import deleteModal from "@/components/modal/deleteModal.vue";
  import { ToastNotification } from "@/core";

  const columns = [
    {
      title: "Material Group",
      dataIndex: "material_group",
      customRender: ({ text }) => text?.name || "-",
    },
    {
      title: "Cigarette Pack Size",
      dataIndex: "cigarette_pack_size",
    },
    {
      title: "Action",
      key: "action",
    },
  ];

  const search = ref("");
  const loading = ref(false);
  const cps = ref([]);
  const single = ref();
  const pagination = ref({ pageSize: 20, current: 1, total: 1 });
  const material_groups = ref([]);
  const material_group = ref("");

  const setItem = (item) => {
    single.value = item;
  };

  const getCPS = async (page = 1) => {
    loading.value = true;
    await store
      .dispatch("get", {
        hasRegion: true,
        endpoint: `cigarette-pack-sizes?material_group=${material_group.value}&page=${page}`,
      })
      .then((resp) => {
        cps.value = resp.data.data;
        pagination.value = {
          pageSize: resp.data.per_page,
          current: resp.data.current_page,
          total: resp.data.total,
        };
      });
    loading.value = false;
  };

  const getMaterialGroup = async () => {
    await store
      .dispatch("get", {
        hasRegion: false,
        endpoint: `material-groups`,
      })
      .then((resp) => {
        material_groups.value = resp.data;
        console.log("material_groups", material_groups.value);
      });
  };

  const handlePageChange = (pag, filters, sorter) => {
    console.log("pag", pag);
    console.log("filters", filters);
    console.log("sorter", sorter);
    getCPS(pag.current);
  };

  const deleteItem = async () => {
    await store
      .dispatch("post", {
        hasRegion: true,
        endpoint: `cigarette-pack-size/delete`,
        details: { cigarette_pack_size: single.value.id },
      })
      .then(() => {
        ToastNotification(true, `Cigarette pack size deleted`);
        window.setTimeout(() => {
          window.location.reload();
        }, 1500);
      });
  };

  onMounted(() => {
    getCPS();
    getMaterialGroup();
  });
</script>
