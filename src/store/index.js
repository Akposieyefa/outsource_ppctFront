import { createStore } from "vuex";
import * as actions from "./actions";
import mutations from "./mutations";

export default createStore({
  state: {
    endpoint: process.env.VUE_APP_ENDPOINT,
    user: null,
    region: null,
    loader: false,
    token: null,
  },
  mutations,
  actions,
});
