import Brands from "@/views/pages/master-setup/brand/index.vue";
import CreateOrEditBrand from "@/views/pages/master-setup/brand/createOrEdit.vue";
import Country from "@/views/pages/master-setup/country/index.vue";
import Currency from "@/views/pages/master-setup/currency/index.vue";
import CPS from "@/views/pages/master-setup/cigarette-pack-size/index.vue";
import CreateOrEditCPS from "@/views/pages/master-setup/cigarette-pack-size/createOrEdit.vue";
import ExchangeRate from "@/views/pages/master-setup/exchange-rate/index.vue";
import CreateOrEditExchangeRate from "@/views/pages/master-setup/exchange-rate/createOrEdit.vue";
import ManufacturingSite from "@/views/pages/master-setup/manufacturing-site/index.vue";
import CreateOrEditManufacturingSite from "@/views/pages/master-setup/manufacturing-site/createOrEdit.vue";
import PackTypes from "@/views/pages/master-setup/pack-type/index.vue";
import CreateOrEditPackType from "@/views/pages/master-setup/pack-type/createOrEdit.vue";
import PackagingQuantities from "@/views/pages/master-setup/packaging-quantity/index.vue";
import CreateOrEditPackagingQuantity from "@/views/pages/master-setup/packaging-quantity/createOrEdit.vue";
import Profiles from "@/views/pages/master-setup/profile/index.vue";
import CreateOrEditProfile from "@/views/pages/master-setup/profile/createOrEdit.vue";
import SubstrateSubTypes from "@/views/pages/master-setup/substrate-sub-type/index.vue";
import CreateOrEditSubstrateSubType from "@/views/pages/master-setup/substrate-sub-type/createOrEdit.vue";




const routes = [
  {
    name: "substrate-sub-types",
    path: "/master-setup/substrate-sub-types",
    component: SubstrateSubTypes,
  },
  {
    name: "create-substrate-sub-type",
    path: "/master-setup/substrate-sub-type/create",
    component: CreateOrEditSubstrateSubType,
  },
  {
    name: "edit-substrate-sub-type",
    path: "/master-setup/substrate-sub-type/:id/edit",
    component: CreateOrEditSubstrateSubType,
  },
  {
    name: "profiles",
    path: "/master-setup/profiles",
    component: Profiles,
  },
  {
    name: "create-profile",
    path: "/master-setup/profile/create",
    component: CreateOrEditProfile,
  },
  {
    name: "edit-profile",
    path: "/master-setup/profile/:id/edit",
    component: CreateOrEditProfile,
  },

  {
    name: "brands",
    path: "/master-setup/brands",
    component: Brands,
  },
  {
    name: "create-brand",
    path: "/master-setup/brand/create",
    component: CreateOrEditBrand,
  },
  {
    name: "edit-brand",
    path: "/master-setup/brand/:id/edit",
    component: CreateOrEditBrand,
  },
  {
    name: "countries",
    path: "/master-setup/countries",
    component: Country,
  },
  {
    name: "currencies",
    path: "/master-setup/currency",
    component: Currency,
  },
  {
    name: "cigarette-pack-sizes",
    path: "/master-setup/cigarette-pack-size",
    component: CPS,
  },
  {
    name: "create-cigarette-pack-size",
    path: "/master-setup/cigarette-pack-size/create",
    component: CreateOrEditCPS,
  },
  {
    name: "edit-cigarette-pack-size",
    path: "/master-setup/cigarette-pack-size/:id/edit",
    component: CreateOrEditCPS,
  },
  {
    name: "exchange-rates",
    path: "/master-setup/exchange-rates",
    component: ExchangeRate,
  },
  {
    name: "create-exchange-rate",
    path: "/master-setup/exchange-rate/create",
    component: CreateOrEditExchangeRate,
  },
  {
    name: "edit-exchange-rate",
    path: "/master-setup/exchange-rate/:id/edit",
    component: CreateOrEditExchangeRate,
  },

  {
    name: "manufacturing-sites",
    path: "/master-setup/manufacturing-sites",
    component: ManufacturingSite,
  },
  {
    name: "create-manufacturing-site",
    path: "/master-setup/manufacturing-site/create",
    component: CreateOrEditManufacturingSite,
  },
  {
    name: "edit-manufacturing-site",
    path: "/master-setup/manufacturing-site/:id/edit",
    component: CreateOrEditManufacturingSite,
  },
  {
    name: "pack-types",
    path: "/master-setup/pack-types",
    component: PackTypes,
  },
  {
    name: "create-pack-type",
    path: "/master-setup/pack-type/create",
    component: CreateOrEditPackType,
  },
  {
    name: "edit-pack-type",
    path: "/master-setup/pack-type/:id/edit",
    component: CreateOrEditPackType,
  },
  {
    name: "packaging-quantities",
    path: "/master-setup/packaging-quantities",
    component: PackagingQuantities,
  },
  {
    name: "create-packaging-quantity",
    path: "/master-setup/packaging-quantity/create",
    component: CreateOrEditPackagingQuantity,
  },
  {
    name: "edit-packaging-quantity",
    path: "/master-setup/packaging-quantity/:id/edit",
    component: CreateOrEditPackagingQuantity,
  },
];

export default routes;
