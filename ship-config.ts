interface ShipConfig {
  engineType: string;
  maxSpeed: number;
  shieldCapacity: number;
}

type PartialShipConfig = Partial<ShipConfig>;

type ReadonlyShipConfig = Readonly<ShipConfig>;

const initialConfig: ShipConfig = {
  engineType: 'Warp Drive',
  maxSpeed: 1000,
  shieldCapacity: 5000,
};

const configUpdate: PartialShipConfig = {
  maxSpeed: 1200,
  shieldCapacity: 6000,
};

const readOnlyConfig: ReadonlyShipConfig = initialConfig;
