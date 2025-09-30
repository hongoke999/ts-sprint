interface NavigationLogEntry {
  timestamp: number;
  coordinates: [number, number, number];
  speed: number;
  event: string;
  notes: string;
}

type NavigationData = Pick<NavigationLogEntry, 'timestamp' | 'coordinates'>;

type LogSummary = Omit<NavigationLogEntry, 'notes'>;

const navData: NavigationData = {
  timestamp: 1698765432,
  coordinates: [52.52, 13.405, 35],
};

const logSmry: LogSummary = {
  timestamp: 1698765432,
  coordinates: [52.52, 13.405, 35],
  speed: 750,
  event: 'Takeoff',
};
