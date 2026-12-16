// 場所から場所への道順のデータの形。
// LEARN: 型の読み方は shared/types/area.ts の上を見る

// 道の途中の目印1つ分（写真付き）
export type Waypoint = {
  title: string; // 目印の名前
  mediaId: string; // 目印の写真の id（Media の id）
};

// 道順1本分（出発の場所 → 到着の場所）
export type Route = {
  id: string;
  fromSpotId: string; // 出発する場所（Spot の id）
  toSpotId: string; // 到着する場所（Spot の id）
  waypoints: Waypoint[]; // 途中の目印の一覧（通る順に並べる）
  measuredMinutes?: number; // 実際に歩いて測った時間（分）。省略可
};
