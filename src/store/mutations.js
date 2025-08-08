export default {
  getUser(state) {
    var data = localStorage.getItem("ppct");
    if (!data) {
      state.user = null;
      state.token = null;
      window.location.href = "/login";
    }
    data = decodeURIComponent(data);
    data = JSON.parse(data);
    // console.log(data)
    state.user = data.data;
    state.token = data.token;
  },
  setUser(state, data) {
    state.user = data.data;
    state.token = data.token;
    var result = encodeURIComponent(JSON.stringify(data));
    localStorage.setItem("ppct", result);
  },

  setRegion(state, data) {
    state.region = data;
    var result = encodeURIComponent(JSON.stringify(data));
    localStorage.setItem("ppct_region", result);
  },

  getRegion(state) {
    var data = localStorage.getItem("ppct_region");
    if (!data) {
      this.getUser(state);
      data = state.user.regions[0];
    } else {
      data = decodeURIComponent(data);
      data = JSON.parse(data);
    }

    state.region = data;
  },

  logout(state) {
    window.localStorage.removeItem("ppct");
    state.user = null;
    state.token = null;
    state.regions = null;
    window.location.href = "/login";
  },
};
