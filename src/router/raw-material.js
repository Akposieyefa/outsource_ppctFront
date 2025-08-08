import Foils from "@/views/pages/raw-materials/foil/index.vue";
import CreateOrEditFoil from "@/views/pages/raw-materials/foil/createOrEdit.vue";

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
];

export default routes;
