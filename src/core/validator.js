import { email, helpers, minLength, required } from "@vuelidate/validators";

export const folioRule = {
  id: {},
  supplier_site: {
    required: helpers.withMessage("Supplier site is required", required),
  },
  foil_supplier: {
    required: helpers.withMessage("Foil supplier is required", required),
  },
  foil_grade: {
    required: helpers.withMessage("Foil grade is required", required),
  },
  foil_cost_delivered_duty_paid: {
    required: helpers.withMessage(
      "Foil cost delivered duty paid is required",
      required
    ),
  },
  currency: { required: helpers.withMessage("Currency is required", required) },
};
