// 地域の中にあるお店や施設（スポット）のデータの形。
// LEARN: 型の読み方は shared/types/area.ts の上を見る

// スポットの種類
// LEARN: ここに並べた言葉のどれか1つだけを書ける（| は「または」）
export type SpotCategory =
  | 'cafe'
  | 'restaurant'
  | 'bookstore'
  | 'supermarket'
  | 'park'
  | 'station'
  | 'other'
  | 'home';

// スポット1件分
export type Spot = {
  id: string;
  areaId: string; // どの地域にあるか（Area の id）
  name: string; // 店名・施設名
  mediaIds: string[]; // 写真の id の一覧（Media の id）
  lat: number; // 緯度（地図の縦の位置）
  lng: number; // 経度（地図の横の位置）
  openingHours?: string; // 営業時間（省略可）
  category: SpotCategory; // 種類（上の SpotCategory のどれか）
  // LEARN: boolean は true（はい）か false（いいえ）のどちらか
  hasWifi?: boolean; // Wi-Fi があるか
  crowdLevel?: 'low' | 'medium' | 'high'; // 混み具合（空いている / ふつう / 混んでいる）
  hasPowerOutlet?: boolean; // 電源（コンセント）が使えるか
  tags: string[];
  guideComment?: string; // 案内役のひとことコメント
};
