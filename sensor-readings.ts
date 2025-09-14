type SensorReading = {
  type: string;
  value: number;
  isCritical?: boolean;
};

const sensorReading1: SensorReading = {
  type: 'temperature',
  value: 25,
  isCritical: false,
};

const sensorReading2: SensorReading = {
  type: 'radiation',
  value: 150,
};
