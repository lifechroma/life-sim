// LEARN: 「型（type）」＝ データがどんな項目を持ち、それぞれ何の種類の値なのかを決めた設計図。
// LEARN: 実際の画面の動きには影響しないが、書き間違えるとエディタがすぐに教えてくれる。
// LEARN: 型の読み方
// LEARN: - string   … 文字列（'吉祥寺' など）
// LEARN: - number   … 数値（90000 など）
// LEARN: - string[] … 文字列がいくつも並んだ配列（['A', 'B'] など）
// LEARN: - 項目名の後ろの ? … 書かなくてもよい項目（省略可能）

// 地域1件分のデータの形。実際のデータは app/data/areas.ts にある
export type Area = {
  id: string; // 地域を見分けるための名前。URL にも使う（例: 'kichijoji'）
  name: string; // 表示用の地域名（例: '吉祥寺'）
  prefecture: string; // 都道府県
  catchphrase: string; // ひとことで表す紹介文
  tags: string[]; // 絞り込みに使うタグ
  rentAverage?: number; // 家賃の平均（円）。わからなければ省略してよい
  thumbnailMediaId: string; // 代表の写真の id（app/data/media.ts の id）
  mediaIds: string[]; // 詳細ページに出す写真の id の一覧
};
