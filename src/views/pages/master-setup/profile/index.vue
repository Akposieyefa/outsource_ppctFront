<template>
  <layout-header></layout-header>
  <layout-sidebar></layout-sidebar>
  <div class="page-wrapper exchange-rates">
    <div class="content">
      <div class="page-header">
        <div class="add-item d-flex">
          <div class="page-title">
            <h4>Profile</h4>
          </div>
        </div>
        <ul class="table-top-head"></ul>
        <div class="page-btn">
          <router-link :to="{ name: 'create-profile' }" class="btn btn-added"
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
                  <input
                    type="text"
                    class="form-control"
                    placeholder="Profile ID"
                    v-model="filter.profile_id"
                  />
                </div>
                <div class="search-input">
                  <vue-select
                    :options="material_groups"
                    name="code"
                    v-model="filter.material_group"
                    placeholder="Material group"
                  />
                </div>
                <div class="search-input">
                  <input
                    type="text"
                    class="form-control"
                    placeholder="Pack Style / Bobbin Specifications"
                    v-model="filter.pack_style"
                  />
                </div>
                <button
                  class="btn btn-primary mt-0 rounded-2"
                  @click="getProfile()"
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
              :data-source="profiles"
              :pagination="pagination"
              :loading="loading"
              @change="handlePageChange"
            >
              <template #bodyCell="{ column, record }">
                <template v-if="column.dataIndex === 'layout_width'">
                  <td>{{ formatAmount(record.layout_width) }}</td>
                </template>
                <template v-if="column.dataIndex === 'layout_length'">
                  <td>{{ formatAmount(record.layout_length) }}</td>
                </template>

                <template v-if="column.key === 'action'">
                  <td class="action-table-data">
                    <div class="edit-delete-action">
                      <a
                        class="me-2 p-2 mb-0"
                        :href="`/master-setup/profile/${record.id}/edit`"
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
  <deleteModal :title="'Delete Profile'" @delete="deleteItem"></deleteModal>
</template>
<script setup>
  import { onMounted, ref } from "vue";
  import store from "@/store";
  import { formatAmount } from "@/core/helper";
  import deleteModal from "@/components/modal/deleteModal.vue";
  import { ToastNotification } from "@/core";

  const columns = [
    {
      title: "Profile ID",
      dataIndex: "profile_id",
    },
    {
      title: "Material Group",
      dataIndex: "material_group",
      customRender: ({ text }) => text?.name || "-",
    },
    {
      title: "Pack Style / Bobbin Specifications",
      dataIndex: "pack_style",
    },
    {
      title: "Layout Width",
      dataIndex: "layout_width",
    },
    {
      title: "Layout Length",
      dataIndex: "layout_height",
    },
    {
      title: "Status",
      dataIndex: "status",
      customRender: ({ text }) => (text == 1 ? "Active" : "Inactive"),
    },

    {
      title: "Action",
      key: "action",
    },
  ];

  const filter = ref({
    profile_id: "",
    pack_style: "",
    material_group: "",
  });
  const loading = ref(false);
  const profiles = ref([]);
  const material_groups = ref([]);
  const pagination = ref({ pageSize: 20, current: 1, total: 1 });
  const single = ref({});

  const setData = (item) => {
    single.value = item;
  };

  const getProfile = async (page = 1) => {
    loading.value = true;
    var hd = {
      hasRegion: true,
      endpoint: `profiles?material_group=${filter.value.material_group}&profile_id=${filter.value.profile_id}&pack_style=${filter.value.pack_style}&page=${page}`,
    };
    await store.dispatch("get", hd).then((resp) => {
      profiles.value = resp.data.data;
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
        material_groups.value = resp.data.map((item) => {
          return { ...item, text: item.name };
        });
      });
  };

  const handlePageChange = (pag) => {
    getProfile(pag.current);
  };

  const deleteItem = async () => {
    await store
      .dispatch("post", {
        hasRegion: true,
        endpoint: `profile/delete`,
        details: { profile: single.value.id },
      })
      .then(() => {
        ToastNotification(true, `Profile deleted`);
        window.setTimeout(() => {
          window.location.reload();
        }, 1000);
      });
  };

  onMounted(() => {
    getProfile();
    getMaterialGroup();
  });
</script>
<style>
  .exchange-rates .select2-container {
    min-width: 12em !important;
  }
</style>
