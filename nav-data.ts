interface NavigationLogEntry {
  timestamp: number;
  coordinates: [number, number, number];
  speed: number;
  event: string;
  notes: string;
}

type NavigationData = {
  timestamp: NavigationLogEntry['timestamp'];
  coordinates: NavigationLogEntry['coordinates'];
};

type LogSummary = {
  timestamp: NavigationLogEntry['timestamp'];
  coordinates: NavigationLogEntry['coordinates'];
  speed: NavigationLogEntry['speed'];
  event: NavigationLogEntry['event'];
};

const navData: NavigationData = {
  timestamp: 1700000000000,
  coordinates: [12, -5, 30],
};

const logSmry: LogSummary = {
  timestamp: 1700000001000,
  coordinates: [15, -3, 25],
  speed: 250,
  event: 'Course Correction',
};
