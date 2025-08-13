<template>
  <layout-header />
  <layout-sidebar />

  <div class="page-wrapper">
    <div class="content">
      <div class="page-header">
        <h4>{{ isEdit ? 'Edit Ink' : 'Create New Ink' }}</h4>
        <button class="btn btn-secondary" @click="goBack">Back</button>
      </div>

      <form @submit.prevent="submitForm" class="card p-4">
        <div class="row g-3">
          <div class="col-md-6">
            <label>Material Type</label>
            <select v-model="form.material_type" class="form-control" required>
              <option value="">Select</option>
              <option value="Printed Packaging">Printed Packaging</option>
              <!-- Add more types if needed -->
            </select>
          </div>

          <div class="col-md-6">
            <label>Ink Code</label>
            <input type="text" v-model="form.ink_code" class="form-control" required />
          </div>

          <div class="col-md-6">
            <label>Ink Description</label>
            <input type="text" v-model="form.ink_description" class="form-control" />
          </div>

          <div class="col-md-6">
            <label>Legacy Supplier Remark</label>
            <input
              type="text"
              v-model="form.legacy_supplier_remark"
              class="form-control"
            />
          </div>

          <!-- Add any additional fields here -->

          <div class="col-12">
            <button class="btn btn-primary" type="submit">
              {{ isEdit ? 'Update' : 'Create' }}
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useStore } from "vuex";
import { message } from "ant-design-vue";

const router = useRouter();
const route = useRoute();
const store = useStore();

const isEdit = ref(false);
const form = ref({
  material_type: "",
  ink_code: "",
  ink_description: "",
  legacy_supplier_remark: "",
  // Extend with other necessary fields
});

const goBack = () => router.push("/ink");

const fetchInk = async (id) => {
  try {
    const resp = await store.dispatch("get", {
      hasRegion: true,
      endpoint: `foil/${id}`,
    });
    form.value = resp.data;
  } catch (err) {
    message.error("Failed to fetch ink data.");
    goBack();
  }
};

const submitForm = async () => {
  try {
    const endpoint = isEdit.value
      ? `foil/update/${route.params.id}`
      : "foil/store";

    await store.dispatch("post", {
      hasRegion: true,
      endpoint,
      details: form.value,
    });

    message.success(isEdit.value ? "Updated successfully" : "Created successfully");
    goBack();
  } catch (err) {
    message.error("Failed to submit form.");
  }
};

onMounted(() => {
  if (route.params.id) {
    isEdit.value = true;
    fetchInk(route.params.id);
  }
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
.card {
  margin-top: 20px;
}
</style>
