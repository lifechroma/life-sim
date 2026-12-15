export type PlanItem = {
  id: string;
  spotId: string;
  startTime: number; // 0時から数えた分（9:00 なら 540）
  durationMinutes: number;
  activityName: string;
};

export type Plan = {
  id: string;
  items: PlanItem[];
  areaId: string;
  name: string;
};
