export type Waypoint = {
  title: string;
  mediaId: string;
};

export type Route = {
  id: string;
  fromSpotId: string;
  toSpotId: string;
  waypoints: Waypoint[];
  measuredMinutes?: number;
};
