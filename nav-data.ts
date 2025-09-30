export interface NavigationLogEntry {
  timestamp: number;
  coordinates: [number, number, number];
  speed: number;
  event: string;
  notes: string;
}

export type NavigationData = Pick<
  NavigationLogEntry,
  `timestamp` | `coordinates`
>;

export type LogSummary = Omit<NavigationLogEntry, `notes`>;

export const navData: NavigationData = {
  timestamp: 1698765432,
  coordinates: [52.52, 13.405, 35],
};

export const logSmry: LogSummary = {
  timestamp: 1698765432,
  coordinates: [52.52, 13.405, 35],
  speed: 750,
  event: `Takeoff`,
};
