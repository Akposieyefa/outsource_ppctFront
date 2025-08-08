import { ToastNotification } from "@/core";
import axios from "axios";

export const handleError = (context, error) => {
  var msg = "";
  if (error.request.status == 422) {
    var resp = JSON.parse(error.request.response);
    console.log("ddkk", resp);
    var err = resp.errors;
    for (var item in err) {
      msg = err[item][0];
      break; // it picks the first error ;
    }
  } else if (error.request.status == 303) {
    resp = JSON.parse(error.request.response);
    msg = resp.error;
    ToastNotification(false, msg);
  } else if (error.request.status == 404) {
    resp = JSON.parse(error.request.response);
    msg = "Request not found";
  } else if (error.request.status == 400) {
    resp = JSON.parse(error.request.response);
    msg = resp.message;
  } else if (error.request.status == 401) {
    msg = "Oops! Authentication error, Please login again";

    ToastNotification(false, msg);
    context.commit("logout");
    // window.location.href="/login";
  } else {
    msg = "Oops! server error, Please try again";
  }
  ToastNotification(false, msg);
};
export const post = (context, details) => {
  var endpoint = details.hasRegion
    ? `/${context.state.region.id}/${details.endpoint}`
    : `/${details.endpoint}`;
  return new Promise((resolve, reject) => {
    axios
      .post(context.state.endpoint + endpoint, details.details, {
        headers: {
          "content-type": "application/json",
          "Access-Control-Allow-Origin": "*",
          Authorization: "Bearer " + context.state.token,
        },
      })
      .then((data) => {
        resolve(data);
      })
      .catch((error) => {
        console.log("error", error);
        context.dispatch("handleError", error);
        reject(error);
      });
  });
};
export const get = (context, details) => {
  var endpoint = details.hasRegion
    ? `/${context.state.region.id}/${details.endpoint}`
    : `/${details.endpoint}`;
  return new Promise((resolve, reject) => {
    axios
      .get(context.state.endpoint + endpoint, {
        headers: {
          Authorization: "Bearer " + context.state.token,
          "Access-Control-Allow-Origin": "*",
          accept: "application/json",
          "content-type": "application/json",
        },
      })
      .then((data) => {
        resolve(data);
      })
      .catch((error) => {
        context.dispatch("handleError", error);
        reject(error);
      });
  });
};

export const patch = (context, details) => {
  var endpoint = details.hasRegion
    ? `/${context.state.region.id}/${details.endpoint}`
    : `/${details.endpoint}`;
  return new Promise((resolve, reject) => {
    axios
      .patch(context.state.endpoint + endpoint, details.details, {
        headers: {
          "content-type": "application/json",
          "Access-Control-Allow-Origin": "*",
          Authorization: "Bearer " + context.state.token,
        },
      })
      .then((data) => {
        resolve(data);
      })
      .catch((error) => {
        context.dispatch("handleError", error);
        reject(error);
      });
  });
};

export const del = (context, details) => {
  var endpoint = details.hasRegion
    ? `/${context.state.region.id}/${details.endpoint}`
    : `/${details.endpoint}`;
  return new Promise((resolve, reject) => {
    axios
      .delete(context.state.endpoint + endpoint, details.details, {
        headers: {
          "content-type": "application/json",
          "Access-Control-Allow-Origin": "*",
          Authorization: "Bearer " + context.state.token,
        },
      })
      .then((data) => {
        resolve(data);
      })
      .catch((error) => {
        context.dispatch("handleError", error);
        reject(error);
      });
  });
};
