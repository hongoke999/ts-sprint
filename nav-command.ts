type Timestamp = {
  timestamp: Date;
};

type Destination = {
  planetName: string;
  sector: string;
} & Timestamp;

type WarpDrive = {
  warpFactor: number;
} & Timestamp;

type NavigationCommand = Destination | WarpDrive;

let destination: Destination = {
  planetName: 'Mars',
  sector: 'Solar System',
  timestamp: new Date(),
};

let warpDrive: WarpDrive = {
  warpFactor: 9.5,
  timestamp: new Date('2025-02-15T10:30:00Z'),
};

let navigationCommand: NavigationCommand = destination;
