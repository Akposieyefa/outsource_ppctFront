<template>
  <layout-header></layout-header>
  <layout-sidebar></layout-sidebar>

  <div class="page-wrapper">
    <div class="content">
      <div class="page-header">
        <h4>Ink</h4>
        <button class="btn btn-success" @click="setFoil(null)">
          <i data-feather="plus-circle"></i> Create New
        </button>
      </div>

      <!-- Filters -->
      <div class="card table-list-card">
        <div class="card-body">
          <div class="row g-2 align-items-end">
            <div class="col-md-3">
              <select v-model="filter.material_type" class="form-control">
                <option value="">Filter by material type</option>
                <option value="Printed Packaging">Printed Packaging</option>
              </select>
            </div>
            <div class="col-md-3">
              <select v-model="filter.process" class="form-control">
                <option value="">Filter by process</option>
                <option value="Embossing, Cutting & Creasing">Embossing, Cutting & Creasing</option>
                <option value="Gravure Printing">Gravure Printing</option>
                <option value="Offline Varnishing">Offline Varnishing</option>
                <option value="Offset Printing">Offset Printing</option>
                <option value="Sheeting">Sheeting</option>
                <option value="Slitting">Slitting</option>
              </select>
            </div>
            <div class="col-md-3">
              <input
                type="text"
                class="form-control"
                placeholder="Description"
                v-model="filter.description"
              />
            </div>
            <div class="col-md-3">
              <button class="btn btn-primary w-100" @click="applyFilter">Filter</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Table -->
      <a-table
        :columns="columns"
        :data-source="folios"
        :pagination="pagination"
        :loading="loading"
        row-key="id"
        @change="handlePageChange"
        :scroll="{ x: 'max-content' }"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'action'">
            <div class="action-table-data">
              <span class="me-2 text-primary" @click="setFoil(record)">
                <i data-feather="edit"></i>
              </span>
              <span class="text-danger" @click="deleteFolio(record)">
                <i data-feather="trash-2"></i>
              </span>
            </div>
          </template>
        </template>
      </a-table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useStore } from "vuex";
import { message } from "ant-design-vue";
import feather from "feather-icons";

const store = useStore();

const filter = ref({ description: "", process: "", material_type: "" });
const loading = ref(false);
const folios = ref([]);
const pagination = ref({ pageSize: 20, current: 1, total: 0 });

const columns = [
  { title: "Material Type", dataIndex: "material_type" },
  { title: "Ink Code", dataIndex: "ink_code" },
  { title: "Ink Description", dataIndex: "ink_description" },
  { title: "Legacy Supplier Remark", dataIndex: "legacy_supplier_remark" },
  { title: "Supplier Site", dataIndex: "supplier_site" },
  { title: "Manufacturer", dataIndex: "manufacturer" },
  { title: "Manufacturer Location", dataIndex: "manufacturer_location" },
  { title: "Currency", dataIndex: "currency" },
  { title: "Final Price/Kg", dataIndex: "final_price" },
  { title: "Status", dataIndex: "status" },
  { title: "Action", key: "action" },
];

const setFoil = (item) => {
  console.log("Edit:", item);
  message.info("Open edit modal");
};

// Build query string from filters
const buildQueryParams = (page = 1) => {
  const params = new URLSearchParams();
  params.append("page", page);
  if (filter.value.material_type) params.append("material_type", filter.value.material_type);
  if (filter.value.process) params.append("process", filter.value.process);
  if (filter.value.description) params.append("description", filter.value.description);
  return params.toString();
};

// GET data using query filters
const getFolios = async (page = 1) => {
  loading.value = true;
  const query = buildQueryParams(page);
  await store
    .dispatch("get", {
      hasRegion: true,
      endpoint: `foils?${query}`,
    })
    .then((resp) => {
      folios.value = resp.data.data;
      pagination.value = {
        pageSize: resp.data.per_page,
        current: resp.data.current_page,
        total: resp.data.total,
      };
    })
    .catch((err) => {
      console.error("Error fetching foils:", err);
      message.error("Failed to load data");
    });
  loading.value = false;
};

const applyFilter = () => {
  pagination.value.current = 1;
  getFolios(1);
};

const handlePageChange = (pag) => {
  pagination.value.current = pag.current;
  getFolios(pag.current);
};

const deleteFolio = (item) => {
  if (confirm("Delete this record?")) {
    store
      .dispatch("post", {
        hasRegion: true,
        endpoint: `foil/delete`,
        details: { foil: item.id },
      })
      .then(() => {
        message.success("Deleted successfully");
        getFolios(pagination.value.current);
      })
      .catch(() => {
        message.error("Delete failed");
      });
  }
};

onMounted(() => {
  feather.replace();
  getFolios();
});
</script>

<style scoped>
.page-header {
  padding: 15px 0;
  border-bottom: 1px solid #ddd;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.action-table-data i {
  cursor: pointer;
}
</style>
