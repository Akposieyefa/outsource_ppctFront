import Foils from "@/views/pages/raw-materials/foil/index.vue";
import CreateOrEditFoil from "@/views/pages/raw-materials/foil/createOrEdit.vue";

import inkfamilytype from "@/views/pages/raw-materials/ink-family-type/index.vue";

const routes = [
  {
    name: "foils",
    path: "/raw-material/foils",
    component: Foils,
  },
  {
    name: "create-foil",
    path: "/raw-material/foil/create",
    component: CreateOrEditFoil,
  },

  {
    name: "edit-foil",
    path: "/raw-material/foil/:id/edit",
    component: CreateOrEditFoil,
  },

  {
    name: "ink-family-type",
    path: "/raw-material/ink-family-type",
    component: inkfamilytype,
  }

  

];

export default routes;
