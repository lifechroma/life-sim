// 1日の過ごし方プラン（予定表）のデータの形。
// LEARN: 型の読み方は shared/types/area.ts の上を見る

// 予定1つ分（例: 9:00 から 60分、カフェで朝ごはん）
export type PlanItem = {
  id: string;
  spotId: string; // どの場所での予定か（Spot の id）
  startTime: number; // 0時から数えた分（9:00 なら 540）
  durationMinutes: number; // かかる時間（分）
  activityName: string; // やること（例: '朝ごはん'）
};

// プラン全体。予定（PlanItem）がいくつも並んだもの
export type Plan = {
  id: string;
  items: PlanItem[]; // 予定の一覧
  areaId: string; // どの地域のプランか（Area の id）
  name: string; // プランの名前
};
