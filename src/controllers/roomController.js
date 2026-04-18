const Room = require("../models/Room");

const TARGET_REQUIRED_MESSAGE =
  "Target data is required. Send target as { temperature, humidity, status } or send targetTemperature, targetHumidity, targetStatus directly.";

const CURRENT_REQUIRED_MESSAGE =
  "Current data is required. Send current as { temperature, humidity, status } or send currentTemperature, currentHumidity, currentStatus directly.";

const buildTarget = (body) => {
  if (body.target) {
    return body.target;
  }

  if (body.required) {
    return body.required;
  }

  return {
    temperature: body.targetTemperature ?? body.temperature,
    humidity: body.targetHumidity ?? body.humidity,
    status: body.targetStatus ?? body.status,
  };
};

const buildCurrent = (body) => {
  if (body.current) {
    return body.current;
  }

  return {
    temperature: body.currentTemperature ?? body.temperature,
    humidity: body.currentHumidity ?? body.humidity,
    status: body.currentStatus ?? body.status,
  };
};

const normalizePayload = (body) => {
  const target = buildTarget(body);

  return {
    device_id: body.device_id,
    location: body.location,
    type: body.type,
    current: {
      temperature: 0,
      humidity: 0,
      status: "inactive",
    },
    target,
  };
};

const addRoom = async (req, res, next) => {
  try {
    const payload = normalizePayload(req.body);

    if (
      payload.target.temperature == null ||
      payload.target.humidity == null ||
      !payload.target.status
    ) {
      return res.status(400).json({
        message: TARGET_REQUIRED_MESSAGE,
      });
    }

    const room = await Room.create(payload);

    res.status(201).json({
      message: "Room created successfully",
      room,
    });
  } catch (error) {
    next(error);
  }
};

const updateTarget = async (req, res, next) => {
  try {
    const { id } = req.params;
    const target = buildTarget(req.body);

    if (
      target.temperature == null ||
      target.humidity == null ||
      !target.status
    ) {
      return res.status(400).json({
        message: TARGET_REQUIRED_MESSAGE,
      });
    }

    const room = await Room.findByIdAndUpdate(
      id,
      { target },
      { new: true, runValidators: true }
    );

    if (!room) {
      return res.status(404).json({
        message: "Room not found",
      });
    }

    res.json({
      message: "Target updated successfully",
      room,
    });
  } catch (error) {
    next(error);
  }
};

const updateCurrent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const current = buildCurrent(req.body);

    if (
      current.temperature == null ||
      current.humidity == null ||
      !current.status
    ) {
      return res.status(400).json({
        message: CURRENT_REQUIRED_MESSAGE,
      });
    }

    const room = await Room.findByIdAndUpdate(
      id,
      { current },
      { new: true, runValidators: true }
    );

    if (!room) {
      return res.status(404).json({
        message: "Room not found",
      });
    }

    res.json({
      message: "Current updated successfully",
      room,
    });
  } catch (error) {
    next(error);
  }
};

const getRooms = async (req, res, next) => {
  try {
    const rooms = await Room.find().sort({ createdAt: -1 });

    res.json({
      count: rooms.length,
      rooms,
    });
  } catch (error) {
    next(error);
  }
};

const getRoomById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const room = await Room.findById(id);

    if (!room) {
      return res.status(404).json({
        message: "Room not found",
      });
    }

    res.json({
      room,
    });
  } catch (error) {
    next(error);
  }
};

const deleteRoom = async (req, res, next) => {
  try {
    const { id } = req.params;
    const room = await Room.findByIdAndDelete(id);

    if (!room) {
      return res.status(404).json({
        message: "Room not found",
      });
    }

    res.json({
      message: "Room deleted successfully",
      room,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addRoom,
  getRooms,
  getRoomById,
  updateTarget,
  updateCurrent,
  deleteRoom,
};
