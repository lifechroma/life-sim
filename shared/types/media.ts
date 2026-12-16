// 写真・動画1件分のデータの形。実際のデータは app/data/media.ts にある。
// LEARN: 型の読み方は shared/types/area.ts の上を見る
export type Media = {
  id: string; // 写真を見分けるための名前。地域側の mediaIds からこの id で指定する
  url: string; // 写真・動画の場所（URL）
  // LEARN: 'image' | 'video' ＝「'image' か 'video' のどちらか」だけ書ける（| は「または」）
  type: 'image' | 'video';
  alt: string; // 写真が見えない人や、読み込めなかったときに代わりに伝える説明文
  credit?: string; // 出典（省略可）
  timeOfDay?: 'morning' | 'afternoon' | 'evening' | 'night'; // 撮った時間帯（省略可）
};
