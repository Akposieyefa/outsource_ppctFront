import Machine from "@/views/pages/machines/index.vue";
import CreateOrEditMachine from "@/views/pages/machines/createOrEdit.vue";
const otherRoutes = [
  {
    path: "/machines",
    name: "machines",
    component: Machine,
  },
  {
    path: "/machine/create",
    name: "create-machine",
    component: CreateOrEditMachine,
  },
  {
    path: "/machine/:id/edit",
    name: "edit-machine",
    component: CreateOrEditMachine,
  },
];
export default otherRoutes;
