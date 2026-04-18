const ControlSettings = require("../models/ControlSettings");

const DASHBOARD_KEY = "main-dashboard";
const ALLOWED_CONTROLS = ["ventilation", "irrigation", "lighting", "heating"];

const toControlResponse = (settings) => {
  const controls = ALLOWED_CONTROLS.map((name) => ({
    name,
    label: settings[name].label,
    enabled: settings[name].enabled,
    statusText: settings[name].enabled ? "Active" : "Inactive",
  }));

  return {
    _id: settings._id,
    key: settings.key,
    controls,
    updatedAt: settings.updatedAt,
    createdAt: settings.createdAt,
  };
};

const getOrCreateSettings = async () => {
  let settings = await ControlSettings.findOne({ key: DASHBOARD_KEY });

  if (!settings) {
    settings = await ControlSettings.create({ key: DASHBOARD_KEY });
  }

  return settings;
};

const getControls = async (req, res, next) => {
  try {
    const settings = await getOrCreateSettings();

    res.json({
      message: "Controls fetched successfully",
      settings: toControlResponse(settings),
    });
  } catch (error) {
    next(error);
  }
};

const updateControl = async (req, res, next) => {
  try {
    const { controlName } = req.params;

    if (!ALLOWED_CONTROLS.includes(controlName)) {
      return res.status(400).json({
        message: `Invalid control name. Allowed values: ${ALLOWED_CONTROLS.join(", ")}`,
      });
    }

    if (typeof req.body.enabled !== "boolean") {
      return res.status(400).json({
        message: "enabled must be a boolean value",
      });
    }

    const settings = await getOrCreateSettings();
    settings[controlName].enabled = req.body.enabled;

    if (typeof req.body.label === "string" && req.body.label.trim()) {
      settings[controlName].label = req.body.label.trim();
    }

    await settings.save();

    res.json({
      message: `${controlName} updated successfully`,
      settings: toControlResponse(settings),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getControls,
  updateControl,
};
