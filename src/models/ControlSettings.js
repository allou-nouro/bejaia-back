const mongoose = require("mongoose");

const controlStateSchema = new mongoose.Schema(
  {
    enabled: {
      type: Boolean,
      required: true,
      default: false,
    },
    label: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const controlSettingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      default: "main-dashboard",
    },
    ventilation: {
      type: controlStateSchema,
      required: true,
      default: {
        enabled: true,
        label: "Ventilation",
      },
    },
    irrigation: {
      type: controlStateSchema,
      required: true,
      default: {
        enabled: true,
        label: "Irrigation",
      },
    },
    lighting: {
      type: controlStateSchema,
      required: true,
      default: {
        enabled: false,
        label: "Lighting",
      },
    },
    heating: {
      type: controlStateSchema,
      required: true,
      default: {
        enabled: false,
        label: "Heating",
      },
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model("ControlSettings", controlSettingsSchema);
