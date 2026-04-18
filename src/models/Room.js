const mongoose = require("mongoose");

const climateSchema = new mongoose.Schema(
  {
    temperature: {
      type: Number,
      required: true,
    },
    humidity: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      required: true,
      trim: true,
      enum: ["active", "inactive", "maintenance"],
    },
  },
  { _id: false }
);

const roomSchema = new mongoose.Schema(
  {
    device_id: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      required: true,
      trim: true,
    },
    current: {
      type: climateSchema,
      required: true,
      default: {
        temperature: 0,
        humidity: 0,
        status: "inactive",
      },
    },
    target: {
      type: climateSchema,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model("Room", roomSchema);
