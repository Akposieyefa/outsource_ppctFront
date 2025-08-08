<template>
  <layout-header></layout-header>
  <layout-sidebar></layout-sidebar>
  <div class="page-wrapper">
    <div class="content">
      <div class="page-header">
        <div class="add-item d-flex">
          <div class="page-title">
            <h4 class="fw-bold">
              {{ route.name == "edit-profile" ? "Edit" : "Create" }}
              Profile
            </h4>
            <h6>
              {{ route.name == "edit-profile" ? "Edit" : "Create new" }}
              profile
            </h6>
          </div>
        </div>
        <div class="page-btn mt-0">
          <router-link :to="{ name: 'profiles' }" class="btn btn-secondary"
            ><i data-feather="arrow-left" class="me-2"></i>Back</router-link
          >
        </div>
      </div>
      <form class="add-product-form" @submit.prevent="saveProfile()">
        <div class="card">
          <div class="card-body add-product">
            <div class="row">
              <div class="col-sm-7 col-12">
                <div class="accordions-items-seperate">
                  <div class="row">
                    <div class="col-12">
                      <div class="mb-3">
                        <label class="form-label"
                          >Profile ID<span class="text-danger ms-1"
                            >*</span
                          ></label
                        >
                        <input
                          type="text"
                          class="form-control"
                          v-model="profile.profile_id"
                        />
                      </div>
                    </div>
                    <div class="col-12">
                      <div class="mb-3">
                        <label class="form-label"
                          >Material Group<span class="text-danger ms-1"
                            >*</span
                          ></label
                        >
                        <vue-select
                          :options="material_groups"
                          v-model="profile.material_group"
                          placeholder="Select material group"
                        />
                      </div>
                    </div>
                    <div class="col-12">
                      <div class="accordion-card-one accordion" id="pack_style">
                        <div class="accordion-item border mb-4">
                          <div class="accordion-header" id="headingOne">
                            <div
                              class="accordion-button"
                              data-bs-toggle="collapse"
                              data-bs-target="#pack_styleOne"
                              aria-controls="pack_styleOne"
                            >
                              <div class="addproduct-icon">
                                <h5>
                                  <i data-feather="info" class="add-info"></i
                                  ><span>Pack Style</span>
                                </h5>
                                <a href="javascript:void(0);">
                                  <i
                                    data-feather="chevron-down"
                                    class="chevron-down-add"
                                  ></i
                                ></a>
                              </div>
                            </div>
                          </div>
                          <div
                            id="pack_styleOne"
                            class="accordion-collapse collapse show"
                            aria-labelledby="headingSpacingOne"
                            data-bs-parent="#pack_style"
                          >
                            <div class="accordion-body">
                              <div class="row">
                                <div class="col-sm-6 col-12">
                                  <div class="mb-3">
                                    <label class="form-label"
                                      >Cigarette Length<span
                                        class="text-danger ms-1"
                                        >*</span
                                      ></label
                                    >
                                    <vue-select
                                      :options="cigarette_lenghts"
                                      v-model="profile.cigarette_length"
                                      placeholder="Select"
                                      @select="
                                        setPackStyle($event, 'cigarette_length')
                                      "
                                    />
                                  </div>
                                </div>
                                <div class="col-sm-6 col-12">
                                  <div class="mb-3">
                                    <label class="form-label"
                                      >Cig Circumference<span
                                        class="text-danger ms-1"
                                        >*</span
                                      ></label
                                    >
                                    <vue-select
                                      :options="cigarette_circumferences"
                                      v-model="profile.cigarette_circumference"
                                      placeholder="Select"
                                      @select="
                                        setPackStyle(
                                          $event,
                                          'cigarette_circumference'
                                        )
                                      "
                                    />
                                  </div>
                                </div>
                                <div class="col-sm-6 col-12">
                                  <div class="mb-3">
                                    <label class="form-label"
                                      >Pack Type<span class="text-danger ms-1"
                                        >*</span
                                      ></label
                                    >
                                    <vue-select
                                      :options="pack_types"
                                      v-model="profile.pack_type"
                                      placeholder="Select"
                                      @select="
                                        setPackStyle($event, 'pack_type')
                                      "
                                    />
                                  </div>
                                </div>
                                <div class="col-sm-6 col-12">
                                  <div class="mb-3">
                                    <label class="form-label"
                                      >Cigarette Pack Size<span
                                        class="text-danger ms-1"
                                        >*</span
                                      ></label
                                    >
                                    <vue-select
                                      :options="cigarette_pack_sizes"
                                      v-model="profile.cigarette_pack_size"
                                      placeholder="Select"
                                      @select="
                                        setPackStyle(
                                          $event,
                                          'cigarette_pack_size'
                                        )
                                      "
                                    />
                                  </div>
                                </div>
                                <div class="col-sm-6 col-12">
                                  <div class="mb-3">
                                    <label class="form-label"
                                      >Cutting Tool<span
                                        class="text-danger ms-1"
                                        >*</span
                                      ></label
                                    >
                                    <vue-select
                                      :options="cutting_tools"
                                      v-model="profile.cutting_tool"
                                      placeholder="Select"
                                      @select="
                                        setPackStyle($event, 'cutting_tool')
                                      "
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="col-sm-5 col-12">
                <div class="accordion-card-one accordion" id="addInfo">
                  <div class="accordion-item border mb-4">
                    <div class="accordion-header" id="headingOne">
                      <div
                        class="accordion-button"
                        data-bs-toggle="collapse"
                        data-bs-target="#addInfoOne"
                        aria-controls="addInfoOne"
                      >
                        <div class="addproduct-icon">
                          <h5>
                            <i data-feather="info" class="add-info"></i
                            ><span>Additional Information</span>
                          </h5>
                          <a href="javascript:void(0);">
                            <i
                              data-feather="chevron-down"
                              class="chevron-down-add"
                            ></i
                          ></a>
                        </div>
                      </div>
                    </div>
                    <div
                      id="addInfoOne"
                      class="accordion-collapse collapse show"
                      aria-labelledby="headingSpacingOne"
                      data-bs-parent="#addInfo"
                    >
                      <div class="accordion-body">
                        <div class="row">
                          <div class="col-12">
                            <div class="mb-3">
                              <label class="form-label">Abbreviation</label>
                              <input
                                type="text"
                                class="form-control"
                                v-model="profile.abbreviation"
                              />
                            </div>
                          </div>
                          <div class="col-12">
                            <div class="mb-3">
                              <label class="form-label">Description</label>
                              <input
                                type="text"
                                class="form-control"
                                v-model="profile.description"
                              />
                            </div>
                          </div>
                        </div>
                        <div class="row">
                          <div class="col-12">
                            <div class="mb-3">
                              <label class="form-label">Pack Style</label>
                              <input
                                type="text"
                                disabled
                                v-model="profile.pack_style"
                                class="form-control"
                              />
                            </div>
                          </div>
                          <div class="col-12">
                            <div class="mb-3">
                              <label class="form-label">Layout Width</label>
                              <input
                                type="number"
                                step="0.01"
                                v-model="profile.layout_width"
                                class="form-control"
                              />
                            </div>
                          </div>
                          <div class="col-12">
                            <div class="mb-3">
                              <label class="form-label">Layout Length</label>
                              <input
                                type="number"
                                v-model="profile.layout_length"
                                step="0.01"
                                class="form-control"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-lg-12">
          <div class="d-flex align-items-center justify-content-start mb-4">
            <button type="submit" class="btn btn-primary" :disabled="loading">
              <span v-if="loading"> Loading... </span>
              <span v-else>
                {{ route.name == "edit-profile" ? "Update" : "Save" }}
              </span>
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>
<script setup>
  import { onMounted, ref } from "vue";
  import store from "@/store";
  import { useRoute } from "vue-router";
  import { ToastNotification } from "@/core";

  const loading = ref(false);
  const profile = ref({
    id: "",
    abbreviation: "",
    material_group: "",
    profile_id: "",
    cigarette_length: "",
    cigarette_circumference: "",
    pack_type: "",
    cigarette_pack_size: "",
    cutting_tool: "",
    description: "",
    pack_style: "",
    layout_width: "",
    layout_length: "",
  });
  const predata = ref({});
  const material_groups = ref([]);
  const cigarette_circumferences = ref([]);
  const cigarette_lenghts = ref([]);
  const pack_types = ref([]);
  const cigarette_pack_sizes = ref([]);
  const cutting_tools = ref([]);
  const route = useRoute();

  var pack_style = ref({
    cigarette_length: "",
    cigarette_circumference: "",
    pack_type: "",
    cigarette_pack_size: "",
    cutting_tool: "",
  });

  const getProfile = async () => {
    loading.value = true;
    await store
      .dispatch("get", {
        hasRegion: true,
        endpoint: `profile/${route.params.id}`,
      })
      .then((resp) => {
        profile.value = resp.data;
        profile.value.material_group = profile.value.material_group_id;
        profile.value.cigarette_circumference =
          profile.value.cigarette_circumference_id;
        profile.value.cigarette_length = profile.value.cigarette_length_id;
        profile.value.cigarette_pack_size =
          profile.value.cigarette_pack_size_id;
        profile.value.cutting_tool = profile.value.cutting_tool_id;
        profile.value.pack_type = profile.value.pack_type_id;
        profile.value.layout_length = profile.value.layout_height;

        var split = profile.value.pack_style.split("_");
        pack_style.value.cigarette_length = split[0];
        pack_style.value.cigarette_circumference = split[1];
        pack_style.value.pack_type = split[2];
        pack_style.value.cigarette_pack_size = split[3];
        pack_style.value.cutting_tool = split[4];
      });
    loading.value = false;
  };

  const saveProfile = async () => {
    console.log("profile.value", profile.value);
    loading.value = true;
    var method = `${route.name == "edit-profile" ? "patch" : "post"}`;
    await store
      .dispatch(method, {
        hasRegion: true,
        endpoint: `profile`,
        details: profile.value,
      })
      .then((resp) => {
        ToastNotification(
          true,
          `${
            route.name == "edit-profile" ? "Profile updated" : "Profile saved"
          }`
        );
        loading.value = false;
        if (route.name != "edit-profile") {
          window.setTimeout(() => {
            window.location.href = "/master-setup/profiles";
          }, 1000);
        }
      })
      .catch(() => {
        loading.value = false;
      });
  };

  const setPackStyle = (item, label) => {
    console.log("item", label, item);
    if (label == "cigarette_length") {
      pack_style.value.cigarette_length = item.code;
    }
    if (label == "cigarette_circumference") {
      pack_style.value.cigarette_circumference = item.code;
    }
    if (label == "pack_type") {
      pack_style.value.pack_type = item.code;
    }
    if (label == "cigarette_pack_size") {
      pack_style.value.cigarette_pack_size = item.cigarette_pack_size;
    }
    if (label == "cutting_tool") {
      pack_style.value.cutting_tool = item.code;
    }
    profile.value.pack_style = `${pack_style.value.cigarette_length}_${pack_style.value.cigarette_circumference}_${pack_style.value.pack_type}_${pack_style.value.cigarette_pack_size}_${pack_style.value.cutting_tool}`;
  };

  const getCreateProfileData = async () => {
    await store
      .dispatch("get", {
        hasRegion: true,
        endpoint: `get-profile-predata`,
      })
      .then((resp) => {
        predata.value = resp.data;
        cigarette_circumferences.value = resp.data.cigarette_circumference.map(
          (item) => {
            return { ...item, text: `${item.code} - ${item.description}` };
          }
        );
        cigarette_lenghts.value = resp.data.cigarette_length.map((item) => {
          return { ...item, text: `${item.code} - ${item.description}` };
        });
        pack_types.value = resp.data.pack_types.map((item) => {
          return { ...item, text: `${item.code} - ${item.description}` };
        });
        cigarette_pack_sizes.value = resp.data.cigarette_pack_sizes.map(
          (item) => {
            return { ...item, text: item.cigarette_pack_size };
          }
        );
        cutting_tools.value = resp.data.cutting_tools.map((item) => {
          return { ...item, text: `${item.code} - ${item.description}` };
        });
      });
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

  onMounted(() => {
    if (route.name == "edit-profile") {
      getProfile();
    }
    getCreateProfileData();
    getMaterialGroup();
  });
</script>
