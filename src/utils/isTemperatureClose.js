const DEFAULT_TEMPERATURE_TOLERANCE = 3;

const isTemperatureClose = (
  current,
  target,
  tolerance = DEFAULT_TEMPERATURE_TOLERANCE
) => {
  const currentTemperature = current?.temperature;
  const targetTemperature = target?.temperature;

  if (currentTemperature == null || targetTemperature == null) {
    return false;
  }

  return Math.abs(currentTemperature - targetTemperature) <= tolerance;
};

module.exports = {
  isTemperatureClose,
  DEFAULT_TEMPERATURE_TOLERANCE,
};
