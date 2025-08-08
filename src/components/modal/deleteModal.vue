<template>
  <div class="modal fade" id="delete-modal">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="page-wrapper-new p-0">
          <div class="content p-5 px-3 text-center">
            <span
              class="rounded-circle d-inline-flex p-2 bg-danger-transparent mb-2"
            >
              <vue-feather type="trash-2"></vue-feather>
            </span>
            <h4 class="fs-20 fw-bold mb-2 mt-1">{{ props.title }}</h4>
            <p class="mb-0 fs-16">Are you sure?</p>
            <div class="modal-footer-btn mt-3 d-flex justify-content-center">
              <button
                type="button"
                class="btn me-2 btn-secondary fs-13 fw-medium p-2 px-3 shadow-none"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>
              <button
                @click="deleteFunc()"
                class="btn btn-primary fs-13 fw-medium p-2 px-3"
                :disabled="loading"
              >
                {{ loading ? "Loading" : "Yes Delete" }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
  import { ref } from "vue";

  const props = defineProps({
    title: {
      default: "",
    },
  });
  const loading = ref(false);
  const emit = defineEmits(["delete"]);

  const deleteFunc = () => {
    loading.value = true;
    emit("delete");
  };
</script>
